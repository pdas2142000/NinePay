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

const useOtpViewModel = ({ phoneNumber, setOtpModal }: OtpScreenProps) => {
    /**
     * Form Hook
     */
    const { control, handleSubmit } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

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
        const token = '12345';
        showToast('success', 'Login successfully');
        login({
            Token: token || null,
            user: data || null,
        });
        setOtpModal(false);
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
    };
};

export default useOtpViewModel;
