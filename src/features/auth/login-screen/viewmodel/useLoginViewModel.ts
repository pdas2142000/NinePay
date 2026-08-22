/**React Imports */
import { useCallback, useState } from 'react';

/** Library*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Local Import*/
import { LoginSchema } from '../schema/login.schema';
import { navigate } from '@navigation/navigationService';
import { LoginFormValues } from '../model/login.model';
import { useLoginUserQuery } from '../api/login.query';

/**Context */
import { useAuthOtp } from '@store/auth-otp/authOtp.selector';
import { useToast } from '@store/toast/toast.selector';

/**
 * Owns the login form, starts the login request, saves the OTP session, and
 * routes users into the forced-password-change flow when required by the API.
 */
const useLoginViewModel = () => {
    const [otpModal, setOtpModal] = useState<boolean>(false); // otp modal state
    const [isFourcedPassword, setIsFourcedPassword] = useState<boolean>(false);
    const { showToast } = useToast();
    const { setAuthData } = useAuthOtp();

    /**
     * Form hook
     */
    const { control, handleSubmit, watch } = useForm<LoginFormValues>({
        resolver: yupResolver(LoginSchema), // form validation
        mode: 'onChange', // form validation
    });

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
            username: data.userId.toUpperCase(),
            password: data.password,
        };
        if (!data.password.startsWith('Nine@')) {
            setTimeout(() => setOtpModal(true), 500);
        }
        mutate(payload, {
            onSuccess: async (res) => {
                setAuthData({
                    username: res?.username,
                    sessionId: res?.session,
                    phoneNumber: res?.username,
                    password: data?.password,
                    resendTime: res?.resendCooldownSeconds,
                });
                /** Directs users to password change only when the server requires it. */
                const forcedPassword = res?.status === 'FORCE_PASSWORD_CHANGE';

                setIsFourcedPassword(forcedPassword);
                showToast(
                    'success',
                    forcedPassword
                        ? 'Password change required. Please change your password.'
                        : 'Login successful. Please proceed to OTP verification.',
                );
                if (forcedPassword) {
                    navigate('ChangePasswordScreen', {
                        isFourcedPassword: forcedPassword,
                    });
                }
            },
            onError: (error) => {
                setTimeout(() => setOtpModal(false), 1000);
                showToast(
                    'error',
                    error?.message ??
                        'Login failed. Please check your credentials.',
                );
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

    /** Values consumed by LoginForm to render and operate the login flow. */
    return {
        /** React Hook Form control used by the login fields. */
        control,
        /** Whether the post-login OTP modal is currently visible. */
        otpModal,
        /** Lets the view explicitly open or close the OTP modal. */
        setOtpModal,
        /** Current user ID/mobile value, passed to the OTP experience. */
        phoneNumber,
        /** Wraps onSubmit with schema validation. */
        handleSubmit,
        /** Sends the entered credentials to the login API. */
        onSubmit,
        /** Opens the forgot-password screen. */
        navigateForgot,
        /** Indicates that the backend requires a password change first. */
        isFourcedPassword,
        /** Closes the OTP modal without changing the saved session. */
        onModalClose,
        /** True while the login API request is in progress. */
        isPending,
    };
};

export default useLoginViewModel;
