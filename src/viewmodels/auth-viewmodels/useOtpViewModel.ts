/**React Imports */
import { useEffect, useMemo, useState } from 'react';

/**Local Imports */
import { maskPhoneNumber } from '../../utils/maskPhone';
import { OtpSchema } from '../../components/forms/core';
import {
    OtpFormValues,
    OtpScreenProps,
    RegisterDeviceRequest,
} from '@models/auth-models/otp.model';
import { handleApiError } from '../../utils/handleApiError';
import combineLoading from '../../utils/combineLoading';

/**Context */
import { DecodedUser, useAuth } from '@context/auth-context/AuthContext';
import { useToast } from '@context/toast-context/ToastContext';
import { useAuthOtpContext } from '@context/auth-otp-context/AuthOtpContext';

/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import {
    startSmsHandling,
    retrieveVerificationCode,
} from '@eabdullazyanov/react-native-sms-user-consent';
import DeviceInfo from 'react-native-device-info';
import { jwtDecode } from 'jwt-decode';

/**Services */
import {
    useAddFCM,
    useOtpVerificationQuery,
    useResendOTPQuery,
} from '@services/auth/auth.query';
import { getFCMTokenOnly } from '@services/media/notification.service';
import { ResendFormValues } from '@models/auth-models/login.model';

/**Main Export */
const useOtpViewModel = ({ isForgotPassword }: OtpScreenProps) => {
    const [fcmToken, SetFcmToken] = useState<string>('');

    /**
     * Form Hook
     */
    const { control, handleSubmit, setValue } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

    const { mutate, isPending: isOtpVerificationPending } =
        useOtpVerificationQuery();
    const { mutate: ResendOtp, isPending: isResendPending } =
        useResendOTPQuery();
    const { mutate: AddFCM, isPending: isAddFCMPending } = useAddFCM();
    const { authData, setAuthData, clearAuthData } = useAuthOtpContext();

    /**
     * States
     */
    const [timer, setTimer] = useState<number>(authData?.resendTime || 60);
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

    /**
     * Context
     */
    const { login } = useAuth();
    const { showToast } = useToast();

    /**
     * OTP Timer
     */
    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else {
            setIsResendDisabled(false);
        }
        return () => clearInterval(interval);
    }, [timer]);

    /**
     * Resend OTP
     */
    const handleResendOtp = () => {
        const payload: ResendFormValues = {
            username: authData?.username,
            session: authData?.sessionId,
        };

        ResendOtp(payload, {
            onSuccess: (res) => {
                setAuthData((prev) => ({
                    ...prev,
                    sessionId: res.session,
                }));
                showToast('success', 'Resend OTP successful');
                setTimer(authData?.resendTime || 60);
                setIsResendDisabled(true);
            },
            onError: (error) => {
                handleApiError(
                    error,
                    showToast,
                    'Resend OTP failed. Please try again.',
                );
            },
        });
    };

    useEffect(() => {
        const fetchToken = async () => {
            const token = await getFCMTokenOnly();
            SetFcmToken(token || '');
        };
        fetchToken();
    }, []);

    /**
     * Submit Handler
     */
    const onSubmit = (data: OtpFormValues) => {
        const payload = {
            otp: data.otp,
            session: authData?.sessionId,
            username: authData?.username,
        };

        mutate(payload, {
            onSuccess: async (res) => {
                if (isForgotPassword) {
                    return;
                }
                
                const token = res?.accessToken;
                const idToken = res?.idToken;

                if (!token || !idToken) return;

                try {
                    const decoded = jwtDecode<DecodedUser>(idToken);

                    const fcmPayload: RegisterDeviceRequest = {
                        userId: decoded['custom:user_id'],
                        userType: decoded['cognito:groups']?.[0] || '',
                        fcmToken,
                        platform: 'ANDROID',
                        deviceId: await DeviceInfo.getUniqueId(),
                        appVersion: DeviceInfo.getVersion(),
                    };

                    AddFCM(fcmPayload, {
                        onSuccess: () => {
                            login({
                                token,
                                user: res || null,
                            });
                            showToast('success', 'OTP verified successfully');
                            clearAuthData();
                        },
                        onError: () => {
                            // still allow login if FCM registration fails
                            login({
                                token,
                                user: res || null,
                            });
                            showToast('success', 'OTP verified successfully');
                            clearAuthData();
                        },
                    });
                } catch (error) {
                    console.error('FCM registration failed:', error);
                }
            },

            onError: (error) => {
                handleApiError(
                    error,
                    showToast,
                    'OTP verification failed. Please try again.',
                );
            },
        });
    };

    /**
     * Masked Phone Number
     */
    const maskedNumber = useMemo(() => {
        return maskPhoneNumber(authData?.phoneNumber);
    }, [authData?.phoneNumber]);

    useEffect(() => {
        /**
         * Start SMS Consent Listener
         */
        const stopListening = startSmsHandling((event) => {
            /**
             * Full SMS
             */
            const sms = event?.sms || '';
            if (sms) {
                /**
                 * Remove spaces
                 * Example:
                 * 518 386 -> 518386
                 */
                const cleanedSms = sms.replace(/\s/g, '');
                /**
                 * Extract OTP
                 */
                const extractedOtp = retrieveVerificationCode(cleanedSms, 6);
                if (extractedOtp) {
                    setValue('otp', extractedOtp);
                }
            }
        });

        return () => {
            stopListening();
        };
    }, [setValue]);

    return {
        control,
        timer,
        maskedNumber,
        isResendDisabled,
        handleSubmit,
        onSubmit,
        handleResendOtp,
        isPending: combineLoading(isOtpVerificationPending, isAddFCMPending),
        isResendPending,
    };
};

export default useOtpViewModel;
