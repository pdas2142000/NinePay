/**React Imports */
import { useCallback } from 'react';
/**Local Import */
import { handleApiError } from '../../utils/handleApiError';
import { useForgetPasswordQuery } from '../../services/auth/auth.query';
import { ForgotSchema } from '../../components/forms/core';
import { useToast } from '../../context/toast-context/ToastContext';

/**Liabary */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';

/**Types */
import {
    ForgetFormValues,
    ForgotPayload,
} from '../../models/auth-models/forgot.model';

/**Main Export */
const useForgotViewModel = () => {
    const Navigation = useNavigation<any>();

    const { showToast } = useToast();

    /**
     * Form Hook
     */
    const { control, handleSubmit, watch } = useForm<ForgetFormValues>({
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

    /**
     * Navigate Screen
     */
    const onScreenNavigation = useCallback(() => {
        Navigation.navigate('SetNewPasswordScreen', {
            phoneNumber,
        });
    }, [Navigation, phoneNumber]);

    /**
     * Submit Handler
     */
    const onSubmit = (data: ForgetFormValues) => {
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
                handleApiError(error, showToast);
            },
        });
    };

    return {
        control,
        isPending,
        handleSubmit,
        onSubmit,
    };
};

export default useForgotViewModel;
