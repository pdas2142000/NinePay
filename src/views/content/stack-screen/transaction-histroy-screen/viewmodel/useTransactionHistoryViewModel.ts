import { useToast } from '@context/toast-context/ToastContext';
import useScrollHandler from '@hooks/useScrollHandler';
import { useRoute } from '@react-navigation/native';
import {
    accountDetailsType,
    TransactionHistoryRouteProp,
} from '../model/transactionHistory.model';
import { formatDate, formatText } from '../../../../../utils';

const useTransactionHistoryViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { showToast } = useToast();
    const route = useRoute<TransactionHistoryRouteProp>();
    const { transactionInfo } = route.params || {};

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
    ];

    return {
        scrollY,
        onScroll,
        scrollRef,
        accountDetails,
        showToast,
        transactionInfo,
    };
};

export default useTransactionHistoryViewModel;
