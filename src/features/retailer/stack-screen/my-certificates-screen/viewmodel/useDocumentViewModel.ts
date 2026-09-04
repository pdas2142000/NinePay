/**React Imports */
import { PermissionsAndroid, Platform } from 'react-native';
import { useEffect, useMemo, useState } from 'react';

/**Library */
import ReactNativeBlobUtil from 'react-native-blob-util';

/**Local Import */
import { DocumentInfo } from '../model/document.model';
import { useRetailerDocuments } from '../api/document.query';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/**Hooks */
import { useScrollHandler } from '@hooks';
import { requestNotificationPermission } from '@core/media/permission.service';

/**Icons */
import DocumentIcon from '@svgs/document-fill.svg';

const formatDocumentName = (documentType: string) =>
    documentType
        .toLowerCase()
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

const getDocumentFileType = (url: string): DocumentInfo['type'] => {
    const path = url.split('?')[0].toLowerCase();
    const isImage = /\.(png|jpe?g|webp)$/.test(path);
    return isImage ? 'image' : 'pdf';
};

const getSafeDocumentName = (document: DocumentInfo) =>
    document.name.replace(/[^a-zA-Z0-9_-]/g, '_');

const getMimeType = (extension: string) =>
    extension === 'pdf'
        ? 'application/pdf'
        : extension === 'png'
        ? 'image/png'
        : extension === 'webp'
        ? 'image/webp'
        : 'image/jpeg';

const getDownloadFileDetails = (document: DocumentInfo) => {
    const urlPath = document.url.split('?')[0];
    const urlExtension = urlPath.match(/\.([a-zA-Z0-9]+)$/)?.[1]?.toLowerCase();
    const extension =
        urlExtension &&
        ['pdf', 'png', 'jpg', 'jpeg', 'webp'].includes(urlExtension)
            ? urlExtension
            : document.type === 'pdf'
            ? 'pdf'
            : 'jpg';
    const mimeType = getMimeType(extension);
    const safeName = getSafeDocumentName(document);

    return {
        extension,
        mimeType,
        fileName: `${safeName}_${Date.now()}.${extension}`,
    };
};

interface DownloadedDocument {
    path: string;
    mimeType: string;
}

const useDocumentViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId, extractUserData } = useAuth();
    const { showToast } = useToast();
    const [downloadingDocumentId, setDownloadingDocumentId] = useState<
        number | null
    >(null);
    const [downloadedDocuments, setDownloadedDocuments] = useState<
        Record<number, DownloadedDocument>
    >({});
    const displayId = extractUserData()?.['cognito:username'] ?? '';

    const { data, isLoading, isError } = useRetailerDocuments(
        userId,
        displayId,
    );

    const documentList: DocumentInfo[] = useMemo(
        () =>
            (data?.documents ?? []).map((document, index) => ({
                id: index + 1,
                name: formatDocumentName(document.documentType),
                type: getDocumentFileType(document.url),
                documentType: document.documentType,
                url: document.url,
                Icon: DocumentIcon,
            })),
        [data?.documents],
    );

    useEffect(() => {
        let isMounted = true;

        const findDownloadedDocuments = async () => {
            if (documentList.length === 0) return;

            const rootDirectory =
                Platform.OS === 'android'
                    ? ReactNativeBlobUtil.fs.dirs.LegacyDownloadDir
                    : ReactNativeBlobUtil.fs.dirs.DocumentDir;
            const ninePayDirectory = `${rootDirectory}/NinePay`;

            if (!(await ReactNativeBlobUtil.fs.exists(ninePayDirectory))) {
                return;
            }

            const files = await ReactNativeBlobUtil.fs.ls(ninePayDirectory);
            const foundDocuments: Record<number, DownloadedDocument> = {};

            documentList.forEach((document) => {
                const prefix = `${getSafeDocumentName(document)}_`;
                const fileName = files
                    .filter((file) => file.startsWith(prefix))
                    .sort()
                    .at(-1);

                if (!fileName) return;

                const extension =
                    fileName.match(/\.([a-zA-Z0-9]+)$/)?.[1]?.toLowerCase() ??
                    (document.type === 'pdf' ? 'pdf' : 'jpg');
                foundDocuments[document.id] = {
                    path: `${ninePayDirectory}/${fileName}`,
                    mimeType:
                        document.type === 'pdf'
                            ? 'application/pdf'
                            : getMimeType(extension),
                };
            });

            if (isMounted) setDownloadedDocuments(foundDocuments);
        };

        findDownloadedDocuments().catch((error) =>
            console.log('Document scan error:', error),
        );

        return () => {
            isMounted = false;
        };
    }, [documentList]);

    const downloadDocument = async (document: DocumentInfo) => {
        let downloadStage = 'preparing download';

        try {
            setDownloadingDocumentId(document.id);

            if (Platform.OS === 'android' && Platform.Version < 29) {
                const permission = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                );

                if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
                    showToast('error', 'Storage permission is required');
                    return;
                }
            }

            if (Platform.OS === 'android') {
                await requestNotificationPermission();
            }

            const { extension, mimeType, fileName } =
                getDownloadFileDetails(document);
            const rootDirectory =
                Platform.OS === 'android'
                    ? ReactNativeBlobUtil.fs.dirs.LegacyDownloadDir
                    : ReactNativeBlobUtil.fs.dirs.DocumentDir;
            const ninePayDirectory = `${rootDirectory}/NinePay`;
            const destinationPath = `${ninePayDirectory}/${fileName}`;

            downloadStage = 'creating NinePay folder';
            if (!(await ReactNativeBlobUtil.fs.exists(ninePayDirectory))) {
                await ReactNativeBlobUtil.fs.mkdir(ninePayDirectory);
            }

            downloadStage = 'downloading file';
            const response = await ReactNativeBlobUtil.config(
                Platform.OS === 'android'
                    ? {
                          addAndroidDownloads: {
                              useDownloadManager: true,
                              notification: true,
                              mediaScannable: true,
                              title: document.name,
                              description: 'Downloading NinePay document',
                              mime: mimeType,
                              path: destinationPath,
                          },
                      }
                    : {
                          path: destinationPath,
                          appendExt: extension,
                      },
            ).fetch('GET', document.url);
            const status = response.info().status;

            if (status && (status < 200 || status >= 300)) {
                throw new Error(`Document download failed with ${status}`);
            }

            if (!(await ReactNativeBlobUtil.fs.exists(destinationPath))) {
                throw new Error('Downloaded file was not found in storage');
            }

            if (Platform.OS === 'android') {
                await ReactNativeBlobUtil.fs.scanFile([
                    { path: destinationPath, mime: mimeType },
                ]);
            }

            setDownloadedDocuments((current) => ({
                ...current,
                [document.id]: { path: destinationPath, mimeType },
            }));

            showToast('success', 'Document downloaded successfully');
        } catch (error) {
            console.log('Document Download Error:', error);
            const reason =
                error instanceof Error
                    ? error.message
                    : typeof error === 'string'
                    ? error
                    : 'Unknown native error';
            showToast(
                'error',
                `Unable to download while ${downloadStage}: ${reason}`,
            );
        } finally {
            setDownloadingDocumentId(null);
        }
    };

    const openDownloadedDocument = async (document: DocumentInfo) => {
        const downloadedDocument = downloadedDocuments[document.id];

        if (
            !downloadedDocument ||
            !(await ReactNativeBlobUtil.fs.exists(downloadedDocument.path))
        ) {
            setDownloadedDocuments((current) => {
                const updated = { ...current };
                delete updated[document.id];
                return updated;
            });
            showToast('error', 'Downloaded document was not found');
            return;
        }

        try {
            if (Platform.OS === 'android') {
                await ReactNativeBlobUtil.android.actionViewIntent(
                    downloadedDocument.path,
                    downloadedDocument.mimeType,
                );
            } else {
                await ReactNativeBlobUtil.ios.openDocument(
                    downloadedDocument.path,
                );
            }
        } catch (error) {
            console.log('Document open error:', error);
            showToast('error', 'No app is available to open this document');
        }
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        documentList,
        isLoading,
        isError,
        downloadDocument,
        openDownloadedDocument,
        downloadingDocumentId,
        downloadedDocuments,
    };
};

export default useDocumentViewModel;
