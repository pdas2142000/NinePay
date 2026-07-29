import { useCallback, useRef, useState } from 'react';
import { Platform } from 'react-native';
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

const formatBytes = (bytes: number): string => {
    if (!bytes || bytes <= 0) {
        return '0 B';
    }

    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const index = Math.floor(Math.log(bytes) / Math.log(1024));

    const value = bytes / Math.pow(1024, index);

    return `${value.toFixed(index === 0 ? 0 : 2)} ${units[index]}`;
};

const getFileName = (url: string): string => {
    try {
        const cleanUrl = url.split('?')[0].split('#')[0];

        const fileName = cleanUrl.split('/').pop();

        if (fileName) {
            const decodedName = decodeURIComponent(fileName);

            if (decodedName.includes('.')) {
                return decodedName;
            }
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
    }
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

    const [downloadedFilePath, setDownloadedFilePath] = useState('');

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

    const downloadDocument = useCallback(
        async (
            fileUrl: string,
            customFileName?: string,
        ): Promise<DownloadResult> => {
            try {
                if (!fileUrl) {
                    throw new Error('File URL is missing');
                }

                setIsDownloading(true);
                setDownloadedFilePath('');
                resetProgress();

                const fileName = customFileName || getFileName(fileUrl);

                const mimeType = getMimeType(fileName);

                const { fs } = ReactNativeBlobUtil;

                /**
                 * Android
                 *
                 * Download Manager will save the file
                 * in the user's Downloads folder.
                 */
                if (Platform.OS === 'android') {
                    const task = ReactNativeBlobUtil.config({
                        addAndroidDownloads: {
                            useDownloadManager: true,
                            notification: true,
                            title: fileName,
                            description: 'Downloading document...',
                            mime: mimeType,
                            mediaScannable: true,
                        },
                    }).fetch('GET', fileUrl);

                    downloadTaskRef.current = task;

                    task.progress(
                        {
                            interval: 250,
                        },
                        (received, total) => {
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
                        },
                    );

                    const response = await task;

                    const statusCode = response.info().status;

                    if (statusCode < 200 || statusCode >= 300) {
                        throw new Error(
                            `Download failed with status code ${statusCode}`,
                        );
                    }

                    const filePath = response.path();

                    setProgress((prev) => ({
                        ...prev,
                        progress: 100,
                        downloadedBytes:
                            prev.totalBytes || prev.downloadedBytes,
                        downloadedSize: prev.totalSize || prev.downloadedSize,
                    }));

                    setDownloadedFilePath(filePath);

                    return {
                        success: true,
                        filePath,
                        fileName,
                    };
                }

                /**
                 * iOS
                 */
                const filePath = `${fs.dirs.DocumentDir}/${fileName}`;

                if (await fs.exists(filePath)) {
                    await fs.unlink(filePath);
                }

                const task = ReactNativeBlobUtil.config({
                    path: filePath,
                    fileCache: false,
                }).fetch('GET', fileUrl);

                downloadTaskRef.current = task;

                task.progress(
                    {
                        interval: 250,
                    },
                    (received, total) => {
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
                    },
                );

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

                setDownloadedFilePath(filePath);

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

        isDownloading,

        progress: progress.progress,

        downloadedBytes: progress.downloadedBytes,
        totalBytes: progress.totalBytes,

        downloadedSize: progress.downloadedSize,
        totalSize: progress.totalSize,

        downloadedFilePath,
    };
};

export default useDocumentDownload;
