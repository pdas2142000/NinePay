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
import { useOtpVerificationQuery } from '../../services/auth/auth.query';
import { handleApiError } from '../../utils/handleApiError';

const useOtpViewModel = ({
    phoneNumber,
    setOtpModal,
    loginData,
}: OtpScreenProps) => {
    /**
     * Form Hook
     */
    const { control, handleSubmit } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

    const { mutate, isPending } = useOtpVerificationQuery();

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

        /**
         * Reset Timer
         */
        setTimer(60);
        setIsResendDisabled(true);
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

    return {
        control,
        timer,
        maskedNumber,
        isResendDisabled,
        handleSubmit,
        onSubmit,
        handleResendOtp,
        isPending,
    };
};

export default useOtpViewModel;
