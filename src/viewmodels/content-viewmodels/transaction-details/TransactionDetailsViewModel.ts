import useScrollHandler from '@hooks/useScrollHandler';
import { useRoute } from '@react-navigation/native';
import { formatDate } from '../../../utils';
import { colors } from '../../../theme';

const TransactionDetailsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { params } = useRoute<any>();
    const TransactionDetails = params?.Data || {};

    console.log('object', TransactionDetails);

    const transactionDetailsArray = [
        {
            label: 'Transaction ID',
            value: TransactionDetails.txnCustomId,
            isCopy: true,
        },
        {
            label: 'Status',
            value: TransactionDetails.txnStatus,
            textColor:
                TransactionDetails.txnStatus === 'SUCCESS'
                    ? colors.np_green
                    : colors.np_error,
        },
        {
            label: 'Source',
            value: TransactionDetails.sourceType,
        },
        {
            label: 'Wallet Type',
            value: TransactionDetails.walletType,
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
            value: TransactionDetails.remarks,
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
