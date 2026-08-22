/*React Imports */
import { useCallback, useEffect, useState } from 'react';

/** Local Import */
import { useSetNewPasswordQuery } from '../api/setNewPassword.query';
import { useForgetPasswordQuery } from '../../forgot-screen/api/forgot.query';
import { SetNewPasswordSchema } from '../schema/set-new-password.schema';
import { useToast } from '@store/toast/toast.selector';

/** Library */
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Type */
import {
    SetNewPassword,
    SetNewPasswordFormProps,
    SetNewPasswordPayload,
} from '../model/setNewPassword.model';
import { replace } from '@navigation/navigationService';

/**
 * Runs the password-reset completion flow: validates the received OTP,
 * updates the password, and controls the resend-OTP countdown.
 */
const useSetNewPasswordViewModel = ({
    phoneNumber,
}: SetNewPasswordFormProps) => {
    const { showToast } = useToast();

    /**
     * Timer State
     */
    const [timer, setTimer] = useState<number>(60);

    /**
     * Resend State
     */
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

    /**
     * Form Hook
     */
    const { control, handleSubmit } = useForm<SetNewPassword>({
        resolver: yupResolver(SetNewPasswordSchema),
        mode: 'onChange',
    });

    /**
     * API Mutation
     */
    const { mutate, isPending } = useSetNewPasswordQuery();
    const { mutate: ResendOtp } = useForgetPasswordQuery();

    /**
     * Navigation
     */
    const onNavigationScreen = useCallback(
        (title?: string, subtext?: string) => {
            replace('ThankYouScreen', {
                title,
                subtext,
                buttonName: 'Go To Login',
                onNavigate: () => replace('LoginScreen'),
            });
        },
        [],
    );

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
            usernameOrMobile: phoneNumber,
        };
        ResendOtp(payload, {
            onSuccess: () => {
                showToast('success', 'OTP resent successfully');
                setTimer(60);
                setIsResendDisabled(true);
            },
            onError: (error) => {
                showToast(
                    'error',
                    error?.message ?? 'Unable to send OTP. Please try again.',
                );
            },
        });
    };

    /**
     * Submit Handler
     */
    const onSubmit = (data: SetNewPassword) => {
        const payload: SetNewPasswordPayload = {
            newPassword: data.password,
            otp: data.otp,
            usernameOrMobile: phoneNumber,
        };

        mutate(payload, {
            onSuccess: () => {
                onNavigationScreen(
                    'Password Changed',
                    'Your password has been updated successfully. Please log in again to continue.',
                );
            },
            onError: (error) => {
                showToast(
                    'error',
                    error?.message ??
                        'Password change failed. Please try again',
                );
            },
        });
    };

    /** Values consumed by SetNewPasswordForm for reset and resend actions. */
    return {
        /** React Hook Form control for OTP and password fields. */
        control,
        /** Wraps onSubmit with reset-password schema validation. */
        handleSubmit,
        /** Confirms the OTP and stores the new password. */
        onSubmit,
        /** Remaining seconds before a new reset OTP can be requested. */
        timer,
        /** Prevents resend until the countdown reaches zero. */
        isResendDisabled,
        /** Requests a fresh reset OTP and restarts the countdown. */
        handleResendOtp,
        /** True while the password-reset confirmation request is running. */
        isPending,
    };
};

export default useSetNewPasswordViewModel;
