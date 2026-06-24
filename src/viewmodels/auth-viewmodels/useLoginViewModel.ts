/**React Imports */
import { useCallback, useEffect, useState } from 'react';

/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Local Import*/
import { LoginSchema } from '@formsCore/form-schemas';
import { navigate } from '../../navigation/navigationService';
import { LoginFormValues } from '@models/auth-models/login.model';
import { useLoginUserQuery } from '@services/auth/auth.query';
import { handleApiError } from '../../utils/handleApiError';
import { isUat } from '../../theme';

/**Context */
import { useAuthOtpContext } from '@context/auth-otp-context/AuthOtpContext';
import { useToast } from '@context/toast-context/ToastContext';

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
     * Handle form submit
     */
    const onSubmit = async (data: LoginFormValues) => {
        const payload: any = {
            username: data.userId,
            password: data.password,
        };

        if (!data.password.startsWith('Nine@')) {
            setOtpModal(true);
        }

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
                    }
                } catch (error) {
                    console.log('Remember login error:', error);
                }
            },
            onError: (error) => {
                setTimeout(() => setOtpModal(false), 1000);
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
    // useEffect(() => {
    //     setValue('userId', 'R4355OD8094');
    //     setValue('password', 'Pratik2000@');
    // }, [setValue, phoneNumber]);

    //Testing for UAT
    useEffect(() => {
        setValue('userId', isUat ? 'R6965WB8117' : '');
        setValue('password', isUat ? 'Manbodh@123' : '');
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
        isPending,
    };
};

export default useLoginViewModel;
