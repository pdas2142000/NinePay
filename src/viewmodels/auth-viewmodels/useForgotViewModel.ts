/**React Imports */
import { useEffect, useState } from 'react';

/**Local Import */
import { handleApiError } from '../../utils/handleApiError';
import { useForgetPasswordQuery } from '../../services/auth/auth.query';
import { ForgotSchema } from '../../components/forms/core';
import { useToast } from '../../context/toast-context/ToastContext';

/**Liabary */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Types */
import {
    ForgetFormValues,
    ForgotPayload,
} from '../../models/auth-models/forgot.model';
// import { navigate } from '../../navigation/navigationService';

/**Main Export */
const useForgotViewModel = () => {
    const { showToast } = useToast();
    const [otpModal, setOtpModal] = useState<boolean>(false);

    /**
     * Form Hook
     */
    const { control, handleSubmit, setValue } = useForm<ForgetFormValues>({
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
    // const phoneNumber = watch('userId');

    // /**
    //  * Navigate Screen
    //  */
    // const onScreenNavigation = useCallback(() => {
    //     navigate('SetNewPasswordScreen', {
    //         phoneNumber,
    //     });
    // }, [phoneNumber]);

    const onModalClose = () => {
        setOtpModal(false); // set otp modal state
    };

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
            onSuccess: (res) => {
                console.log('object', res);
                showToast('success', 'OTP sent successfully');
                setOtpModal(true);
            },
            onError: (error) => {
                handleApiError(error, showToast);
            },
        });
    };
    useEffect(() => {
        setValue('userId', 'R4355OD8094');
    }, [setValue]);

    return {
        control,
        isPending,
        handleSubmit,
        onSubmit,
        otpModal,
        setOtpModal,
        onModalClose,
    };
};

export default useForgotViewModel;
