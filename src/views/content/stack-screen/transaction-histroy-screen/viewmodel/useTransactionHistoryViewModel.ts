/**React Imports */
import { useRef, useState } from 'react';

/**Context */
import { useToast } from '@context/toast-context/ToastContext';

/**Hooks */
import useScrollHandler from '@hooks/useScrollHandler';

/**Liabary */
import { useRoute } from '@react-navigation/native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { PermissionsAndroid, Platform } from 'react-native';
import ViewShot, { ViewShotRef } from 'react-native-view-shot';
import Share from 'react-native-share';

/**Local Import */
import {
    accountDetailsType,
    TransactionHistoryRouteProp,
} from '../model/transactionHistory.model';
import { formatDate, formatText } from '../../../../../utils';

/**Main Export */
const useTransactionHistoryViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { showToast } = useToast();
    const route = useRoute<TransactionHistoryRouteProp>();
    const { transactionInfo } = route.params || {};

    const viewShotRef = useRef<ViewShotRef>(null);

    const [isCapturing, setIsCapturing] = useState(false);

    const accountDetails: accountDetailsType[] = [
        {
            label: 'Status',
            value: formatText(transactionInfo?.status) ?? '--',
        },
        {
            label: 'Refrance ID',
            value: transactionInfo?.referenceId ?? '--',
        },
        {
            label: 'Transaction ID',
            value: transactionInfo?.transactionId ?? '--',
        },
        {
            label: 'Transaction Type',
            value: formatText(transactionInfo?.transactionType) ?? '--',
        },
        {
            label: 'Date & Time',
            value:
                formatDate(transactionInfo?.date, 'Do MMM YYYY, HH:mm A') ??
                '--',
        },
        ...(transactionInfo?.remarks
            ? [
                  {
                      label: 'Remarks:',
                      value: formatText(transactionInfo.remarks),
                  },
              ]
            : []),
    ];
    const handleShare = async () => {
        try {
            setIsCapturing(true);

            await new Promise<void>((resolve) =>
                setTimeout(() => resolve(), 200),
            );

            const uri = await viewShotRef.current?.capture();

            setIsCapturing(false);

            if (!uri) {
                return;
            }
            await Share.open({
                title: 'Transaction Receipt',
                message:
                    `🎉 Transaction Successful!\n\n` +
                    `Thank you for using NinePay.\n\n` +
                    `Your transaction receipt is attached.\n\n` +
                    `Visit us: https://ninepay.in\n\n` +
                    `Have a great day! 😊`,
                url: `file://${uri}`,
                type: 'image/png',
                failOnCancel: false,
            });
        } catch (error) {
            setIsCapturing(false);
            console.log('Share Error', error);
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
            setIsCapturing(true);
            await new Promise<void>((resolve) => {
                setTimeout(resolve, 200);
            });
            const uri = await viewShotRef.current?.capture();
            setIsCapturing(false);
            if (!uri) {
                showToast('error', 'Failed to capture receipt');
                return;
            }
            const fileName = `NinePay_Receipt_${Date.now()}.png`;
            const downloadPath = `${ReactNativeBlobUtil.fs.dirs.LegacyDownloadDir}/${fileName}`;
            // Remove if already exists
            const alreadyExists = await ReactNativeBlobUtil.fs.exists(
                downloadPath,
            );
            if (alreadyExists) {
                await ReactNativeBlobUtil.fs.unlink(downloadPath);
            }
            // Copy image
            await ReactNativeBlobUtil.fs.cp(uri, downloadPath);

            // Verify
            const exists = await ReactNativeBlobUtil.fs.exists(downloadPath);
            if (!exists) {
                throw new Error('File copy failed');
            }
            await ReactNativeBlobUtil.fs.scanFile([
                {
                    path: downloadPath,
                    mime: 'image/png',
                },
            ]);
            showToast('success', 'Receipt saved successfully');
        } catch (error) {
            setIsCapturing(false);
            console.log('Download Error:', error);
            showToast('error', 'Unable to save receipt');
        }
    };

    const isPatmentCredit = transactionInfo?.status === 'CREDIT';

    return {
        scrollY,
        onScroll,
        scrollRef,
        accountDetails,
        transactionInfo,
        handleShare,
        ViewShot,
        viewShotRef,
        isCapturing,
        handleDownload,
        isPatmentCredit,
    };
};

export default useTransactionHistoryViewModel;
