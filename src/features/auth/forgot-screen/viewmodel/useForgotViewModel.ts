/**React Imports */
import { useCallback } from 'react';

/**Local Import */
import { useForgetPasswordQuery } from '../api/forgot.query';
import { ForgotSchema } from '../schema/forgot.schema';
import { useToast } from '@store/toast/toast.selector';

/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Types */
import { ForgotFormValues, ForgotPayload } from '../model/forgot.model';
import { navigate } from '@navigation/navigationService';

/**
 * Manages the forgot-password form and requests a reset OTP before opening
 * the new-password screen with the same user identifier.
 */
const useForgotViewModel = () => {
    const { showToast } = useToast();

    /**
     * Form Hook
     */
    const { control, handleSubmit, watch } = useForm<ForgotFormValues>({
        resolver: yupResolver(ForgotSchema),
        mode: 'onChange',
    });

    /**
     * API Mutation
     */
    const { mutate, isPending } = useForgetPasswordQuery();

    /**
     * Watch Phone Number
     */
    const phoneNumber = watch('userId');

    /** Opens the password-reset screen with the requested user's identifier. */
    const onScreenNavigation = useCallback(() => {
        navigate('SetNewPasswordScreen', {
            phoneNumber,
        });
    }, [phoneNumber]);

    /**
     * Submit Handler
     */
    const onSubmit = (data: ForgotFormValues) => {
        const payload: ForgotPayload = {
            usernameOrMobile: data.userId,
        };

        /**
         * API Call
         */
        mutate(payload, {
            onSuccess: () => {
                showToast('success', 'OTP sent successfully');
                onScreenNavigation();
            },
            onError: (error) => {
                showToast(
                    'error',
                    error?.message ?? 'Unable to send OTP. Please try again.',
                );
            },
        });
    };

    /** Values consumed by ForgotForm to render and submit the reset request. */
    return {
        /** React Hook Form control used by the user ID/mobile field. */
        control,
        /** True while the reset-OTP request is running. */
        isPending,
        /** Wraps onSubmit with the forgot-password schema validation. */
        handleSubmit,
        /** Requests the password-reset OTP for the entered identifier. */
        onSubmit,
    };
};

export default useForgotViewModel;
