/**React Imports */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/**Local Imports */
import { maskPhoneNumber } from '../../utils/maskPhone';
import { useAuth } from '../../context/auth-context/AuthContext';
import { useToast } from '../../context/toast-context/ToastContext';
import { OtpSchema } from '../../components/forms/core';
import {
    OtpFormValues,
    OtpScreenProps,
} from '../../models/auth-models/otp.model';
import {
    useLoginUserQuery,
    useOtpVerificationQuery,
} from '../../services/auth/auth.query';
import { handleApiError } from '../../utils/handleApiError';
import { useAuthOtpContext } from '../../context/auth-otp-context/AuthOtpContext';

/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import {
    startSmsHandling,
    retrieveVerificationCode,
} from '@eabdullazyanov/react-native-sms-user-consent';

/**Main Export */
const useOtpViewModel = ({ setOtpModal,isForgotPassword }: OtpScreenProps) => {
    /**
     * Form Hook
     */
    const { control, handleSubmit, setValue } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

    const { mutate, isPending } = useOtpVerificationQuery();
    const { mutate: ResendOtp, isPending: isResendPending } =
        useLoginUserQuery();
    const { authData, setAuthData, clearAuthData } = useAuthOtpContext();

    /**
     * States
     */
    const [timer, setTimer] = useState<number>(60);
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

    const stopListeningRef = useRef<(() => void) | null>(null);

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
        const payload: any = {
            username: authData?.username,
            password: authData?.password,
        };

        ResendOtp(payload, {
            onSuccess: (res) => {
                setAuthData((prev) => ({
                    ...prev,
                    sessionId: res.session,
                }));
                showToast('success', 'Resend OTP successful');
                setTimer(60);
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
            onSuccess: (res) => {
                if(isForgotPassword){
                    
                }
                const token = res?.accessToken;
                login({
                    token: token || null,
                    user: res || null,
                });
                showToast('success', 'OTP verified successfully');
                setOtpModal(false);
                clearAuthData();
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

    const initializeSmsListener = useCallback(() => {
        /**
         * Cleanup old listener
         */
        if (stopListeningRef.current) {
            stopListeningRef.current();
            stopListeningRef.current = null;
        }

        /**
         * Small delay is IMPORTANT
         * for restarting consent flow
         */
        setTimeout(() => {
            stopListeningRef.current = startSmsHandling((event) => {
                console.log('SMS EVENT:', event);

                const sms = event?.sms || '';

                if (sms) {
                    const cleanedSms = sms.replace(/\s/g, '');

                    const extractedOtp = retrieveVerificationCode(
                        cleanedSms,
                        6,
                    );

                    console.log('OTP:', extractedOtp);

                    if (extractedOtp) {
                        setValue('otp', extractedOtp);
                    }
                }
            });
        }, 300);
    }, [setValue]);

    useEffect(() => {
        initializeSmsListener();

        return () => {
            stopListeningRef.current?.();
        };
    }, [initializeSmsListener]);

    return {
        control,
        timer,
        maskedNumber,
        isResendDisabled,
        handleSubmit,
        onSubmit,
        handleResendOtp,
        isPending,
        isResendPending,
    };
};

export default useOtpViewModel;
