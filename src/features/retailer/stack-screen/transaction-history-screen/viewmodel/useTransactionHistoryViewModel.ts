/**Hooks */
import { useReceiptActions, useScrollHandler } from '@hooks';

/**Library */
import { useRoute } from '@react-navigation/native';

/**Local Import */
import {
    accountDetailsType,
    TransactionHistoryRouteProp,
} from '../model/transactionHistory.model';
import { formatDate, formatText } from '@utils';

/**Main Export */
const useTransactionHistoryViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const route = useRoute<TransactionHistoryRouteProp>();
    const { transactionInfo } = route.params || {};

    const { viewShotRef, isCapturing, handleShare, handleDownload } =
        useReceiptActions({
            shareMessage:
                'Transaction successful! Thank you for using NinePay. Your transaction receipt is attached.',
        });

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

    const isPatmentCredit = transactionInfo?.status === 'CREDIT';

    return {
        scrollY,
        onScroll,
        scrollRef,
        accountDetails,
        transactionInfo,
        handleShare,
        viewShotRef,
        isCapturing,
        handleDownload,
        isPatmentCredit,
    };
};

export default useTransactionHistoryViewModel;
