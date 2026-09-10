/**React Imports */
import { BackHandler } from 'react-native';
import { useCallback, useEffect, useRef, useState } from 'react';

/**Library */
import Clipboard from '@react-native-clipboard/clipboard';
import {
    useFocusEffect,
    useNavigation,
    useRoute,
} from '@react-navigation/native';
import Sound from 'react-native-sound';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Local Import */
import {
    accountDetailsType,
    PaymentStatusRouteProp,
} from '../model/paymentStatus.model';
import { usePaymentStatus } from '../api/paymentStatus.query';
import { homeKeys } from '@features/retailer/tab-screen/home-screen/api/home.key';
import { transactionHistoryKeys } from '@features/retailer/shared/api/retailerShared.key';
import { formatDate, formatText, formatWithCommas } from '@utils';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import {
    useInvalidateQueries,
    useReceiptActions,
    useScrollHandler,
} from '@hooks';

const usePaymentStatusViewModel = () => {
    const route = useRoute<PaymentStatusRouteProp>();
    const navigation = useNavigation<any>();
    const insets = useSafeAreaInsets();

    const { invalidate } = useInvalidateQueries();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { orderId = '', type, bbpsPaymentResponse, paidAt } = route.params;
    const isBbpsPayment = type === 'BBPS' && Boolean(bbpsPaymentResponse);
    const { userId } = useAuth();

    const [status, setStatus] = useState<string | null>(
        bbpsPaymentResponse?.status ?? null,
    );
    const successSoundRef = useRef<Sound | null>(null);
    const hasPlayedSuccessSoundRef = useRef(false);

    const { viewShotRef, isCapturing, handleShare, handleDownload } =
        useReceiptActions({
            fileNamePrefix: isBbpsPayment
                ? 'NinePay_BBPS_Receipt'
                : 'NinePay_Receipt',
            shareTitle: isBbpsPayment
                ? 'BBPS Payment Receipt'
                : 'Transaction Receipt',
            shareMessage: isBbpsPayment
                ? 'BBPS payment successful! Your Bharat Connect payment receipt is attached.'
                : 'Thank you for using NinePay. Your transaction receipt is attached.',
        });

    /**Service */
    const {
        data: statusData,
        isLoading: apiStatusLoading,
        isSuccess,
    } = usePaymentStatus({
        userId: userId ?? '',
        orderId,
        enabled: !isBbpsPayment && Boolean(userId) && Boolean(orderId),
    });

    const statusLoading = isBbpsPayment ? false : apiStatusLoading;

    useEffect(() => {
        if (bbpsPaymentResponse) {
            setStatus(bbpsPaymentResponse.status || 'SUCCESS');
        } else if (statusData?.transactionPaymentStatus) {
            setStatus(statusData.transactionPaymentStatus);
        }
        if ((isSuccess || isBbpsPayment) && userId) {
            invalidate(homeKeys.walletStatus(userId));
            invalidate(transactionHistoryKeys.list(userId));
        }
    }, [
        bbpsPaymentResponse,
        statusData,
        isSuccess,
        isBbpsPayment,
        userId,
        invalidate,
    ]);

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
            isBbpsPayment ? 'bill_pay_success' : 'payment_success',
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
    }, [isBbpsPayment, status]);

    /**Account details */
    const copyValue = (text: string) => Clipboard?.setString(text);

    const accountDetails: accountDetailsType[] = bbpsPaymentResponse
        ? [
              {
                  label: 'Amount',
                  value: formatWithCommas(bbpsPaymentResponse.amountRupees),
                  status: 'SUCCESS',
              },
              {
                  label: 'Status',
                  value: bbpsPaymentResponse.status ?? '--',
              },
              {
                  label: 'Transaction ID',
                  value: bbpsPaymentResponse?.transactionRef ?? '--',
                  isCopy: true,
                  handleCopy: copyValue,
              },
              ...(bbpsPaymentResponse.billNumber
                  ? [
                        {
                            label: 'Bill Number',
                            value: bbpsPaymentResponse.billNumber,
                        },
                    ]
                  : []),
              {
                  label: 'Customer Name',
                  value: bbpsPaymentResponse.customerName || '--',
              },
              ...(bbpsPaymentResponse.billPeriod
                  ? [
                        {
                            label: 'Bill Period',
                            value: bbpsPaymentResponse.billPeriod,
                        },
                    ]
                  : []),
              ...(bbpsPaymentResponse.dueDate
                  ? [
                        {
                            label: 'Due Date',
                            value: formatDate(
                                bbpsPaymentResponse.dueDate,
                                'DD MMM YYYY',
                            ),
                        },
                    ]
                  : []),
              {
                  label: 'Date & Time',
                  value: formatDate(paidAt ?? '', 'DD MMM YYYY, h:mm a'),
              },
          ]
        : [
              {
                  label: 'Amount',
                  value: formatWithCommas(statusData?.amount ?? 0),
                  status: statusData?.transactionPaymentStatus,
              },
              {
                  label: 'Status',
                  value:
                      statusData?.pgType === 'URBANRUPEE'
                          ? formatText(statusData?.transactionPaymentStatus)
                          : '--',
              },
              {
                  label: 'Payment Mode',
                  value: statusData?.chmod?.toUpperCase() ?? '--',
              },
              {
                  label: 'Transaction ID',
                  value: statusData?.orderId ?? '--',
                  isCopy: true,
                  handleCopy: copyValue,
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
        if (isBbpsPayment) {
            navigation.reset({
                index: 0,
                routes: [
                    {
                        name: 'BottomNavigation',
                        params: { screen: 'HomeScreen' },
                    },
                ],
            });
            return;
        }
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
    }, [isBbpsPayment, navigation, type]);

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
        insets,
        isBbpsPayment,
        bbpsRequestId: bbpsPaymentResponse?.requestId,
        handleCopy: copyValue,
    };
};

export default usePaymentStatusViewModel;
