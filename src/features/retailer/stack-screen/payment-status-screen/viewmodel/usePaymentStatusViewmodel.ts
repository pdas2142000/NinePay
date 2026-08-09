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
import { useAuth } from '@store/auth-session/authSession.selector';
import { useInvalidateQueries } from '@hooks/useInvalidateQueries';
import { useEffect, useState } from 'react';
import { homeKeys } from '@features/retailer/tab-screen/home-screen/api/home.key';
import { transactionHistoryKeys } from '@features/retailer/stack-screen/transaction-history-screen/api/transactionHistory.key';
import { formatDate, formatWithCommas } from '../../../../../utils';

/**Mian Export */
const usePaymentStatusViewmodel = () => {
    const route = useRoute<PaymentStatusRouteProp>();
    const navigation = useNavigation<any>();

    const { invalidate } = useInvalidateQueries();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { orderId, type } = route.params;
    const { userId } = useAuth();

    const [status, setStatus] = useState<string | null>(null);

    /**Service */
    const {
        data: statusData,
        isLoading: statusLoading,
        isSuccess,
    } = usePaymentStatus({
        userId: userId ?? '',
        orderId,
    });

    useEffect(() => {
        if (statusData?.transactionPaymentStatus) {
            setStatus(statusData.transactionPaymentStatus);
        }

        if (isSuccess && userId) {
            invalidate(homeKeys.walletStatus(userId));
            invalidate(transactionHistoryKeys.list(userId));
        }
    }, [statusData, isSuccess, userId, invalidate]);

    useEffect(() => {
        return () => {
            setStatus(null);
        };
    }, []);

    /**Account details */
    const accountDetails: accountDetailsType[] = [
        {
            label: 'Amount',
            value: formatWithCommas(statusData?.amount ?? 0),
            status: statusData?.transactionPaymentStatus,
        },
        {
            label: 'Status',
            value: statusData?.statusMessage ?? '--',
        },
        {
            label: 'Payment Mode',
            value: statusData?.chmod ?? '--',
        },
        {
            label: 'Transaction ID',
            value: statusData?.orderId ?? '--',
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
    ];

    const GoBack = () => {
        setStatus(null);
        if (type === 'VIEW_TRANSACTION') {
            navigation.goBack();
            return;
        } else {
            navigation.reset({
                index: 0,
                routes: [
                    {
                        name: 'BottomNavigation',
                        params: { screen: 'WalletScreen' },
                    },
                ],
            });
        }
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        accountDetails,
        status,
        GoBack,
        statusLoading,
        type,
    };
};

export default usePaymentStatusViewmodel;
