/*React Imports */
import { useCallback, useEffect, useState } from 'react';

/** Local Import */
import { handleApiError } from '../../utils/handleApiError';
import { useSetNewPasswordQuery } from '../../services/auth/auth.query';
import { SetNewPasswordSchema } from '../../components/forms/core/form-schemas/setNewPasswordSchema';
import { useToast } from '../../context/toast-context/ToastContext';

/** Liabary */
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';

/**Type */
import {
    SetNewPassword,
    SetNewPasswordFormProps,
    SetNewPasswordPayload,
} from '../../models/auth-models/setNewPassword.model';

/**Main Export */
const useSetNewPasswordViewModel = ({
    phoneNumber,
}: SetNewPasswordFormProps) => {
    const navigation = useNavigation<any>();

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
    const { control, handleSubmit, getValues } = useForm<SetNewPassword>({
        resolver: yupResolver(SetNewPasswordSchema),
        mode: 'onChange',
    });

    /**
     * API Mutation
     */
    const { mutate, isPending } = useSetNewPasswordQuery();

    /**
     * Navigation
     */
    const onNavigationScreen = useCallback(
        (title?: string, subtext?: string) => {
            navigation.replace('ThankYouScreen', {
                title,
                subtext,
            });
        },
        [navigation],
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
        const values = getValues();
        const payload: SetNewPasswordPayload = {
            newPassword: values.password || '',
            otp: values.otp || '',
            usernameOrMobile: phoneNumber,
        };

        console.log('resend_payload', payload);

        /**
         * Call Resend OTP API Here
         */

        setTimer(60);
        setIsResendDisabled(true);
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
                handleApiError(error, showToast);
            },
        });
    };

    return {
        control,
        handleSubmit,
        onSubmit,
        timer,
        isResendDisabled,
        handleResendOtp,
        isPending,
    };
};

export default useSetNewPasswordViewModel;
