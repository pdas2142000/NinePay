/**Hooks */
import useScrollHandler from '@hooks/useScrollHandler';

/**Libraries */
import Clipboard from '@react-native-clipboard/clipboard';
import { useRoute } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';

/**Local Import */
import {
    accountDetailsType,
    PaymentStatusRouteProp,
} from '../model/paymentStatus.model';
import { usePaymentStatus } from '../api/paymentStatus.query';
import { useAuth } from '@context/auth-context/AuthContext';
import { useInvalidateQueries } from '@hooks/useInvalidateQueries';
import { useEffect } from 'react';
import { queryKeys } from '@services/config/queryKeys';
import { formatDate, formatWithCommas } from '../../../../../utils';

/**Mian Export */
const usePaymentStatusViewmodel = () => {
    const route = useRoute<PaymentStatusRouteProp>();
    const navigation = useNavigation<any>();

    const { invalidate } = useInvalidateQueries();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { orderId } = route.params;
    const { userId } = useAuth();
    const {
        data: statusData,
        isLoading: statusLoading,
        isSuccess,
    } = usePaymentStatus({
        userId: userId ?? '',
        orderId,
    });

    useEffect(() => {
        if (isSuccess && userId) {
            invalidate(queryKeys.walletStatusKey(userId));
            invalidate(queryKeys.TransactionHistoryKey(userId));
        }
    }, [isSuccess, userId, invalidate]);

    const status = statusData?.transactionPaymentStatus;

    /**Account details */
    const accountDetails: accountDetailsType[] = [
        {
            label: 'Amount',
            value: formatWithCommas(statusData?.amount ?? 0),
            status: statusData?.transactionPaymentStatus,
        },
        {
            label: 'Transaction ID',
            value: statusData?.orderId ?? '',
            isCopy: true,
            handleCopy: (text: string) => {
                Clipboard.setString(text);
            },
        },
        {
            label: 'Date & Time',
            value: formatDate(
                statusData?.createdAt ?? '',
                'DD MMM YYYY, h:mm a',
            ),
        },
        {
            label: 'Status',
            value: statusData?.statusMessage ?? '--',
        },
    ];

    const GoBack = () => {
        navigation.popToTop();
        navigation.navigate('BottomNavigation', {
            screen: 'WalletScreen',
        });
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        accountDetails,
        status,
        GoBack,
        statusLoading,
    };
};

export default usePaymentStatusViewmodel;
