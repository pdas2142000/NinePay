import useScrollHandler from '@hooks/useScrollHandler';
import { useRoute } from '@react-navigation/native';
import { formatDate, formatText } from '../../../utils';
import { colors } from '../../../theme';

const TransactionDetailsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { params } = useRoute<any>();
    const TransactionDetails = params?.Data || {};

    const transactionDetailsArray = [
        {
            label: 'Transaction ID',
            value: TransactionDetails.txnCustomId,
            isCopy: true,
        },
        {
            label: 'Status',
            value: formatText(TransactionDetails.txnStatus),
            textColor:
                TransactionDetails.txnStatus === 'SUCCESS'
                    ? colors.np_green
                    : colors.np_error,
        },
        {
            label: 'Source',
            value: formatText(TransactionDetails.sourceType),
        },
        {
            label: 'Wallet Type',
            value: formatText(TransactionDetails.walletType),
        },
        {
            label: 'Amount',
            value: `₹${TransactionDetails.amount}`,
        },
        {
            label: 'Date & Time',
            value: formatDate(TransactionDetails.createdAt),
        },
        {
            label: 'Remarks',
            value: formatText(TransactionDetails.remarks),
        },
    ];

    return {
        scrollY,
        onScroll,
        scrollRef,
        transactionDetailsArray,
        TransactionDetails,
    };
};

export default TransactionDetailsViewModel;
