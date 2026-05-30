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
import { LoginFormValues } from '../../models/auth-models/login.model';
import { useLoginUserQuery } from '../../services/auth/auth.query';
import { useToast } from '../../context/toast-context/ToastContext';
import { handleApiError } from '../../utils/handleApiError';
import { useAuthOtpContext } from '../../context/auth-otp-context/AuthOtpContext';

/**Main Export */
const useLoginViewModel = () => {
    const [remember, setRemember] = useState<boolean>(false); // remember state
    const [otpModal, setOtpModal] = useState<boolean>(false); // otp modal state
    const [isFourcedPassword, setIsFourcedPassword] = useState<boolean>(false);
    const { showToast } = useToast();
    const { setAuthData } = useAuthOtpContext();

    /**
     * Form hook
     */
    const { control, handleSubmit, watch, setValue } = useForm<LoginFormValues>(
        {
            resolver: yupResolver(LoginSchema), // form validation
            mode: 'onChange', // form validation
        },
    );

    const { mutate, isPending } = useLoginUserQuery(); // login user mutation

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
     * Handle form submit
     */
    const onSubmit = async (data: LoginFormValues) => {
        const payload: any = {
            username: data.userId,
            password: data.password,
        };

        mutate(payload, {
            onSuccess: async (res) => {
                setAuthData({
                    username: res?.username,
                    sessionId: res?.session,
                    phoneNumber: res?.username,
                    password: data?.password,
                });
                try {
                    /**
                     * Remember login
                     */
                    if (remember) {
                        await saveRememberLogin({
                            userId: data.userId,
                            password: data.password,
                            remember: true,
                        });
                    } else {
                        await removeRememberLogin();
                    }

                    /**
                     * Forced password change
                     */
                    const forcedPassword =
                        res?.status === 'FORCE_PASSWORD_CHANGE';

                    setIsFourcedPassword(forcedPassword);

                    showToast(
                        'success',
                        forcedPassword
                            ? 'Password change required. Please change your password.'
                            : 'Login successful. Please proceed to OTP verification.',
                    );

                    if (forcedPassword) {
                        navigate('ChangePasswordScreen', {
                            phoneNumber: data.userId,
                            isFourcedPassword: forcedPassword,
                            session: res?.session,
                            username: res?.username,
                        });
                    } else {
                        setOtpModal(true);
                        // navigate('OtpConsent');
                    }
                } catch (error) {
                    console.log('Remember login error:', error);
                }
            },
            onError: (error) => {
                console.log(error);
                handleApiError(error, showToast, 'Something went wrong.');
            },
        });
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

    /**
     * Set default value for testing purpose, remove this in production
     */
    useEffect(() => {
        setValue('userId', 'R4355OD8094');
        setValue('password', 'Pratik2000@');
        // setValue('password', 'Nine@80d2f22aZ');
    }, [setValue, phoneNumber]);
    
    // useEffect(() => {
    //     setValue('userId', 'R6987WB5546');
    //     // setValue('password', 'Pratik2000@');
    //     setValue('password', 'Sudipta@123');
    // }, [setValue, phoneNumber]);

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
        isPending,
    };
};

export default useLoginViewModel;
