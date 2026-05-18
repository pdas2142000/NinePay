/**React Imports */
import { useCallback, useEffect, useState } from 'react';

/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Local Import*/
import { LoginSchema } from '../../components/forms/core';
import {
    getRememberLogin,
    removeRememberLogin,
    saveRememberLogin,
} from '../../storage/remember.storage';
import { navigate } from '../../navigation/navigationService';

/**Types */
import { LoginFormValues } from '../../models/auth-models/login.model';

/**Main Export */
const useLoginViewModel = () => {
    const [remember, setRemember] = useState<boolean>(false); // remember state
    const [otpModal, setOtpModal] = useState<boolean>(false); // otp modal state

    /**
     * Form hook
     */
    const { control, handleSubmit, watch, setValue } = useForm<LoginFormValues>(
        {
            resolver: yupResolver(LoginSchema), // form validation
            mode: 'onChange', // form validation
        },
    );

    /**
     * Watch phone number
     */
    const phoneNumber = watch('userId');

    /**
     * Load remembered data
     */
    const loadRememberedData = useCallback(async () => {
        try {
            const data = await getRememberLogin();

            if (data?.remember) {
                setValue('userId', data.userId);
                setValue('password', data.password);
                setRemember(true);
            }
        } catch (error) {
            console.log('loadRememberedData Error:', error);
        }
    }, [setValue]);

    /**
     * Load data only once
     */
    useEffect(() => {
        loadRememberedData();
    }, [loadRememberedData]);

    /**
     * Forced password if user login frist time
     */
    const isFourcedPassword = false;

    /**
     * Handle form submit
     */
    const onSubmit = async (data: LoginFormValues) => {
        try {
            if (remember) {
                await saveRememberLogin({
                    userId: data.userId,
                    password: data.password,
                    remember: true,
                });
            } else {
                await removeRememberLogin();
            }
            if (isFourcedPassword) {
                navigate('ChangePasswordScreen', {
                    phoneNumber: data.userId,
                    isFourcedPassword,
                });
            } else setOtpModal(true); // set otp modal state
        } catch (error) {
            console.log(error); // log error
        }
    };

    /**
     * Navigate to forgot screen
     */
    const navigateForgot = useCallback(() => {
        navigate('ForgotScreen');
    }, []);

    /**
     * Close otp modal
     */
    const onModalClose = () => {
        setOtpModal(false); // set otp modal state
    };

    useEffect(() => {
        setValue('userId', '7207055501');
        setValue('password', 'Pdas2142000@');
    }, [setValue, phoneNumber]);

    return {
        control,
        remember,
        setRemember,
        otpModal,
        setOtpModal,
        phoneNumber,
        handleSubmit,
        onSubmit,
        navigateForgot,
        isFourcedPassword,
        onModalClose,
    };
};

export default useLoginViewModel;
