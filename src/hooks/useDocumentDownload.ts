import { useCallback, useRef, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

export type DownloadProgress = {
    progress: number;
    downloadedBytes: number;
    totalBytes: number;
    downloadedSize: string;
    totalSize: string;
};

export type DownloadResult = {
    success: boolean;
    filePath: string;
    fileName: string;
    error?: unknown;
};

const FOLDER_NAME = 'ninepay'; // Custom directory inside Downloads

const formatBytes = (bytes: number): string => {
    if (!bytes || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const index = Math.floor(Math.log(bytes) / Math.log(1024));
    const value = bytes / Math.pow(1024, index);
    return `${value.toFixed(index === 0 ? 0 : 2)} ${units[index]}`;
};

const getFileName = (url: string): string => {
    try {
        const cleanUrl = url.split('?')[0].split('#')[0];
        const fileName = cleanUrl.split('/').pop();
        if (fileName && decodeURIComponent(fileName).includes('.')) {
            return decodeURIComponent(fileName);
        }
    } catch (error) {
        console.log('File name parsing error:', error);
    }
    return `document_${Date.now()}.pdf`;
};

const getMimeType = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
        case 'pdf':
            return 'application/pdf';
        case 'jpg':
        case 'jpeg':
            return 'image/jpeg';
        case 'png':
            return 'image/png';
        case 'webp':
            return 'image/webp';
        default:
            return 'application/octet-stream';
    }
};

const requestStoragePermission = async () => {
    if (Platform.OS !== 'android') return true;
    if (Platform.Version < 30) {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
            {
                title: 'Storage Permission Required',
                message:
                    'App needs permission to save files to the Downloads folder',
                buttonPositive: 'OK',
            },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
};

const useDocumentDownload = () => {
    const [isDownloading, setIsDownloading] = useState(false);
    const [progress, setProgress] = useState<DownloadProgress>({
        progress: 0,
        downloadedBytes: 0,
        totalBytes: 0,
        downloadedSize: '0 B',
        totalSize: '0 B',
    });

    const downloadTaskRef = useRef<any>(null);

    const resetProgress = useCallback(() => {
        setProgress({
            progress: 0,
            downloadedBytes: 0,
            totalBytes: 0,
            downloadedSize: '0 B',
            totalSize: '0 B',
        });
    }, []);

    /**
     * Requirement 3 & 4: Check if file still exists on disk.
     * If user renamed or deleted the file, this returns false.
     */
    const checkFileExists = useCallback(
        async (filePath: string): Promise<boolean> => {
            if (!filePath) return false;
            try {
                const { fs } = ReactNativeBlobUtil;
                return await fs.exists(filePath);
            } catch (error) {
                console.error('Check file error:', error);
                return false;
            }
        },
        [],
    );

    /**
     * Delete file from inside the app
     */
    const deleteFile = useCallback(
        async (filePath: string): Promise<boolean> => {
            try {
                const { fs } = ReactNativeBlobUtil;
                if (await fs.exists(filePath)) {
                    await fs.unlink(filePath);
                    return true;
                }
            } catch (error) {
                console.error('Delete file error:', error);
            }
            return false;
        },
        [],
    );

    /**
     * Requirement 1: Save document in Download/ninepay folder
     */
    const downloadDocument = useCallback(
        async (
            fileUrl: string,
            customFileName?: string,
        ): Promise<DownloadResult> => {
            try {
                if (!fileUrl) throw new Error('File URL is missing');

                const hasPermission = await requestStoragePermission();
                if (!hasPermission)
                    throw new Error('Storage permission denied');

                setIsDownloading(true);
                resetProgress();

                const fileName = customFileName || getFileName(fileUrl);
                const mimeType = getMimeType(fileName);
                const { fs } = ReactNativeBlobUtil;

                if (Platform.OS === 'android') {
                    // 1. Download to temporary cache
                    const tempFilePath = `${fs.dirs.CacheDir}/${fileName}`;

                    const task = ReactNativeBlobUtil.config({
                        path: tempFilePath,
                        fileCache: true,
                    }).fetch('GET', fileUrl);

                    downloadTaskRef.current = task;

                    task.progress({ interval: 250 }, (received, total) => {
                        const downloadedBytes = Number(received);
                        const totalBytes = Number(total);
                        const percentage =
                            totalBytes > 0
                                ? (downloadedBytes / totalBytes) * 100
                                : 0;

                        setProgress({
                            progress: Math.min(100, Math.round(percentage)),
                            downloadedBytes,
                            totalBytes,
                            downloadedSize: formatBytes(downloadedBytes),
                            totalSize: formatBytes(totalBytes),
                        });
                    });

                    const response = await task;
                    const statusCode = response.info().status;

                    if (statusCode < 200 || statusCode >= 300) {
                        throw new Error(
                            `Download failed with status code ${statusCode}`,
                        );
                    }

                    // Requirement 1: Store inside Download/ninepay
                    const publicPath =
                        await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
                            {
                                name: fileName,
                                parentFolder: FOLDER_NAME, // Saves to Download/ninepay
                                mimeType: mimeType,
                            },
                            'Download',
                            tempFilePath,
                        );

                    // Clean up temp file
                    if (await fs.exists(tempFilePath)) {
                        await fs.unlink(tempFilePath);
                    }

                    setProgress((prev) => ({
                        ...prev,
                        progress: 100,
                        downloadedBytes:
                            prev.totalBytes || prev.downloadedBytes,
                        downloadedSize: prev.totalSize || prev.downloadedSize,
                    }));

                    return {
                        success: true,
                        filePath: publicPath,
                        fileName,
                    };
                }

                // iOS Implementation
                const iosDir = `${fs.dirs.DocumentDir}/${FOLDER_NAME}`;
                if (!(await fs.isDir(iosDir))) {
                    await fs.mkdir(iosDir);
                }

                const filePath = `${iosDir}/${fileName}`;
                if (await fs.exists(filePath)) {
                    await fs.unlink(filePath);
                }

                const task = ReactNativeBlobUtil.config({
                    path: filePath,
                    fileCache: false,
                }).fetch('GET', fileUrl);

                downloadTaskRef.current = task;

                task.progress({ interval: 250 }, (received, total) => {
                    const downloadedBytes = Number(received);
                    const totalBytes = Number(total);
                    const percentage =
                        totalBytes > 0
                            ? (downloadedBytes / totalBytes) * 100
                            : 0;

                    setProgress({
                        progress: Math.min(100, Math.round(percentage)),
                        downloadedBytes,
                        totalBytes,
                        downloadedSize: formatBytes(downloadedBytes),
                        totalSize: formatBytes(totalBytes),
                    });
                });

                const response = await task;
                const statusCode = response.info().status;

                if (statusCode < 200 || statusCode >= 300) {
                    throw new Error(
                        `Download failed with status code ${statusCode}`,
                    );
                }

                setProgress((prev) => ({
                    ...prev,
                    progress: 100,
                    downloadedBytes: prev.totalBytes || prev.downloadedBytes,
                    downloadedSize: prev.totalSize || prev.downloadedSize,
                }));

                return {
                    success: true,
                    filePath,
                    fileName,
                };
            } catch (error) {
                console.error('Document download error:', error);
                return {
                    success: false,
                    filePath: '',
                    fileName: '',
                    error,
                };
            } finally {
                downloadTaskRef.current = null;
                setIsDownloading(false);
            }
        },
        [resetProgress],
    );

    const cancelDownload = useCallback(async () => {
        try {
            if (downloadTaskRef.current) {
                await downloadTaskRef.current.cancel();
            }
        } catch (error) {
            console.log('Cancel download error:', error);
        } finally {
            downloadTaskRef.current = null;
            setIsDownloading(false);
        }
    }, []);

    return {
        downloadDocument,
        cancelDownload,
        checkFileExists,
        deleteFile,
        isDownloading,
        progress: progress.progress,
        downloadedBytes: progress.downloadedBytes,
        totalBytes: progress.totalBytes,
        downloadedSize: progress.downloadedSize,
        totalSize: progress.totalSize,
    };
};

export default useDocumentDownload;
