/**Hooks */
import {
    useInvalidateQueries,
    useReceiptActions,
    useScrollHandler,
} from '@hooks';

/**Libraries */
import Clipboard from '@react-native-clipboard/clipboard';
import {
    useFocusEffect,
    useNavigation,
    useRoute,
} from '@react-navigation/native';
import Sound from 'react-native-sound';
import { BackHandler } from 'react-native';

/**Local Import */
import {
    accountDetailsType,
    PaymentStatusRouteProp,
} from '../model/paymentStatus.model';
import { usePaymentStatus } from '../api/paymentStatus.query';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useCallback, useEffect, useRef, useState } from 'react';
import { homeKeys } from '@features/retailer/tab-screen/home-screen/api/home.key';
import { transactionHistoryKeys } from '@features/retailer/stack-screen/transaction-history-screen/api/transactionHistory.key';
import { formatDate, formatWithCommas } from '@utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Mian Export */
const usePaymentStatusViewModel = () => {
    const route = useRoute<PaymentStatusRouteProp>();
    const navigation = useNavigation<any>();
    const insets = useSafeAreaInsets();

    const { invalidate } = useInvalidateQueries();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { orderId, type } = route.params;
    const { userId } = useAuth();

    const [status, setStatus] = useState<string | null>(null);
    const successSoundRef = useRef<Sound | null>(null);
    const hasPlayedSuccessSoundRef = useRef(false);

    const { viewShotRef, isCapturing, handleShare, handleDownload } =
        useReceiptActions({
            shareMessage:
                'Thank you for using NinePay. Your transaction receipt is attached.',
        });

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
            successSoundRef.current?.release();
            successSoundRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (status !== 'SUCCESS' || hasPlayedSuccessSoundRef.current) {
            return;
        }

        hasPlayedSuccessSoundRef.current = true;
        Sound.setCategory('Playback');

        const successSound = new Sound(
            'payment_success',
            Sound.MAIN_BUNDLE,
            (error) => {
                if (error) {
                    console.warn(
                        'Unable to load payment success sound:',
                        error,
                    );
                    hasPlayedSuccessSoundRef.current = false;
                    successSound.release();
                    if (successSoundRef.current === successSound) {
                        successSoundRef.current = null;
                    }
                    return;
                }

                successSound.setVolume(1);
                successSound.play((playbackSucceeded) => {
                    if (!playbackSucceeded) {
                        console.warn('Payment success sound playback failed');
                    }

                    successSound.release();
                    if (successSoundRef.current === successSound) {
                        successSoundRef.current = null;
                    }
                });
            },
        );

        successSoundRef.current = successSound;
    }, [status]);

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
            value: statusData?.chmod?.toUpperCase() ?? '--',
        },
        {
            label: 'Transaction ID',
            value: statusData?.orderId ?? '--',
            isCopy: true,
            handleCopy: (text: string) => {
                Clipboard?.setString(text);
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

    const GoBack = useCallback(() => {
        setStatus(null);
        if (type === 'VIEW_TRANSACTION') {
            navigation.goBack();
            return;
        }

        navigation.reset({
            index: 0,
            routes: [
                {
                    name: 'BottomNavigation',
                    params: { screen: 'WalletScreen' },
                },
            ],
        });
    }, [navigation, type]);

    useFocusEffect(
        useCallback(() => {
            const backHandler = BackHandler.addEventListener(
                'hardwareBackPress',
                () => {
                    GoBack();
                    return true;
                },
            );

            return () => backHandler.remove();
        }, [GoBack]),
    );

    return {
        scrollY,
        onScroll,
        scrollRef,
        accountDetails,
        status,
        GoBack,
        statusLoading,
        type,
        viewShotRef,
        isCapturing,
        handleShare,
        handleDownload,
        insets
    };
};

export default usePaymentStatusViewModel;
