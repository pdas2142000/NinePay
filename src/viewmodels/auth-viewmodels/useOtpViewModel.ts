import { useEffect, useMemo, useState } from 'react';
import { maskPhoneNumber } from '../../utils/maskPhone';
import { useAuth } from '../../context/auth-context/AuthContext';
import { useToast } from '../../context/toast-context/ToastContext';
import { yupResolver } from '@hookform/resolvers/yup';
import { OtpSchema } from '../../components/forms/core';
import { useForm } from 'react-hook-form';
import {
    OtpFormValues,
    OtpScreenProps,
} from '../../models/auth-models/otp.model';
import {
    useLoginUserQuery,
    useOtpVerificationQuery,
} from '../../services/auth/auth.query';
import { handleApiError } from '../../utils/handleApiError';

import {
    startSmsHandling,
    retrieveVerificationCode,
} from '@eabdullazyanov/react-native-sms-user-consent';

const useOtpViewModel = ({
    phoneNumber,
    setOtpModal,
    loginData,
}: OtpScreenProps) => {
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

    /**
     * States
     */
    const [timer, setTimer] = useState<number>(60);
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
        console.log('Resend OTP');
        const payload: any = {
            username: loginData?.username || '',
            password: loginData?.password || '',
        };

        ResendOtp(payload, {
            onSuccess: () => {
                // const token = res?.refreshToken;
                // login({
                //     Token: token || null,
                //     user: res || null,
                // });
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
            session: loginData?.session || '',
            username: loginData?.username || '',
        };
        mutate(payload, {
            onSuccess: (res) => {
                showToast('success', 'OTP verified successfully');
                const token = res?.refreshToken;
                login({
                    Token: token || null,
                    user: res || null,
                });
                setOtpModal(false);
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
        return maskPhoneNumber(phoneNumber);
    }, [phoneNumber]);

    useEffect(() => {
        /**
         * Start SMS Consent Listener
         */
        const stopListening = startSmsHandling((event) => {
            console.log('SMS EVENT:', event);

            /**
             * Full SMS
             */
            const sms = event?.sms || '';

            if (sms) {
                console.log('FULL SMS:', sms);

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

                console.log('EXTRACTED OTP:', extractedOtp);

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
        isPending,
        isResendPending,
    };
};

export default useOtpViewModel;
