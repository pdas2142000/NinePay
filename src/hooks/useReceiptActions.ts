import { useRef, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Share from 'react-native-share';
import type { ViewShotRef } from 'react-native-view-shot';
import { useToast } from '@store/toast/toast.selector';

interface ReceiptActionsOptions {
    fileNamePrefix?: string;
    shareTitle?: string;
    shareMessage?: string;
    captureDelay?: number;
}

export const useReceiptActions = ({
    fileNamePrefix = 'NinePay_Receipt',
    shareTitle = 'Transaction Receipt',
    shareMessage = 'Your transaction receipt is attached.',
    captureDelay = 200,
}: ReceiptActionsOptions = {}) => {
    const { showToast } = useToast();
    const viewShotRef = useRef<ViewShotRef>(null);
    const [isCapturing, setIsCapturing] = useState(false);

    const captureReceipt = async () => {
        setIsCapturing(true);

        try {
            await new Promise<void>((resolve) =>
                setTimeout(resolve, captureDelay),
            );
            return await viewShotRef.current?.capture();
        } finally {
            setIsCapturing(false);
        }
    };

    const handleShare = async () => {
        try {
            const uri = await captureReceipt();
            if (!uri) {
                showToast('error', 'Failed to capture receipt');
                return;
            }

            await Share.open({
                title: shareTitle,
                message: shareMessage,
                url: `file://${uri}`,
                type: 'image/png',
                failOnCancel: false,
            });
        } catch (error) {
            console.log('Share Error:', error);
            showToast('error', 'Unable to share receipt');
        }
    };

    const handleDownload = async () => {
        try {
            if (Platform.OS === 'android' && Platform.Version < 29) {
                const permission = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                );

                if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
                    showToast('error', 'Storage permission required');
                    return;
                }
            }

            const uri = await captureReceipt();
            if (!uri) {
                showToast('error', 'Failed to capture receipt');
                return;
            }

            const fileName = `${fileNamePrefix}_${Date.now()}.png`;
            const downloadPath = `${ReactNativeBlobUtil.fs.dirs.LegacyDownloadDir}/${fileName}`;

            if (await ReactNativeBlobUtil.fs.exists(downloadPath)) {
                await ReactNativeBlobUtil.fs.unlink(downloadPath);
            }

            await ReactNativeBlobUtil.fs.cp(uri, downloadPath);

            if (!(await ReactNativeBlobUtil.fs.exists(downloadPath))) {
                throw new Error('File copy failed');
            }

            await ReactNativeBlobUtil.fs.scanFile([
                { path: downloadPath, mime: 'image/png' },
            ]);
            showToast('success', 'Receipt saved successfully');
        } catch (error) {
            console.log('Download Error:', error);
            showToast('error', 'Unable to save receipt');
        }
    };

    return {
        viewShotRef,
        isCapturing,
        handleShare,
        handleDownload,
    };
};
