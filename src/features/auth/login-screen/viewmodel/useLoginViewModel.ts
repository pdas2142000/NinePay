/**React Imports */
import { useCallback, useEffect, useRef, useState } from 'react';

/** Library*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import DeviceInfo from 'react-native-device-info';

/**Local Import*/
import { getLocationDeviceInfo } from '@core/media/location.service';
import { LoginSchema } from '../schema/login.schema';
import { navigate } from '@navigation/navigationService';
import { LoginFormValues } from '../model/login.model';
import { useLoginUserQuery } from '../api/login.query';
import useLoginOtpConsent from './useLoginOtpConsent';

/**Context */
import { useAuthOtp } from '@store/auth-otp/authOtp.selector';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/**
 * Owns the login form, starts the login request, saves the OTP session, and
 * routes users into the forced-password-change flow when required by the API.
 */
const useLoginViewModel = () => {
    const [otpModal, setOtpModal] = useState<boolean>(false); // otp modal state
    const [isFourcedPassword, setIsFourcedPassword] = useState<boolean>(false);
    const [isLocationLoading, setIsLocationLoading] = useState<boolean>(false);
    const [deviceInfo, setDeviceInfo] = useState({
        systemName: '',
        ipAddress: '',
        userAgent: {} as any,
        os: '',
        deviceType: '',
    });

    const { showToast } = useToast();
    const { setAuthData, clearAuthData } = useAuthOtp();
    const { receivedOtp, startConsent, stopConsent } = useLoginOtpConsent();
    const { login } = useAuth();

    const submitting = useRef(false);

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
     * Get device information
     */
    useEffect(() => {
        const getDeviceInfo = async () => {
            try {
                const ipAddress = await DeviceInfo.getIpAddress();
                const systemName = DeviceInfo.getSystemName();

                setDeviceInfo({
                    systemName,
                    ipAddress,
                    userAgent: DeviceInfo.getUserAgent(),
                    os: DeviceInfo.getSystemVersion(),
                    deviceType: DeviceInfo.getDeviceType(),
                });
            } catch (error) {
                console.log(
                    '[ContactUsScreen] Device information error:',
                    error,
                );
            }
        };

        getDeviceInfo();
    }, []);

    /**
     * Handle form submit
     */
    const onSubmit = async (data: LoginFormValues) => {
        if (submitting.current || otpModal) return;
        submitting.current = true;
        setOtpModal(false);
        setIsFourcedPassword(false);
        clearAuthData();
        startConsent();

        try {
            setIsLocationLoading(true);
            const locationInfo = await getLocationDeviceInfo();
            const payload = {
                username: data.userId.trim().toUpperCase(),
                password: data.password,
                deviceInfo: {
                    ...locationInfo,
                    ...deviceInfo,
                },
            };
            mutate(payload, {
                onSuccess: async (res) => {
                    try {
                        const forcedPassword =
                            res?.status === 'FORCE_PASSWORD_CHANGE';
                        if (forcedPassword || res?.session) {
                            if (!res?.session || !res?.username) {
                                stopConsent();
                                showToast(
                                    'error',
                                    'Login session was not received. Please try again.',
                                );
                                return;
                            }
                            setAuthData({
                                username: res.username,
                                sessionId: res.session,
                                phoneNumber: res.username,
                                password: data.password,
                                resendTime: res.resendCooldownSeconds ?? 60,
                            });
                            setIsFourcedPassword(forcedPassword);
                            if (forcedPassword) {
                                stopConsent();
                                navigate('ChangePasswordScreen', {
                                    isFourcedPassword: true,
                                });
                            } else {
                                setOtpModal(true);
                                showToast(
                                    'success',
                                    'Enter the OTP sent to your registered mobile number.',
                                );
                            }
                            return;
                        }
                        if (res?.accessToken) {
                            stopConsent();
                            await login({ token: res.accessToken, user: res });
                            clearAuthData();
                            return;
                        }
                        stopConsent();
                        showToast(
                            'error',
                            'Login response did not include an OTP session or login token. Please try again.',
                        );
                    } catch {
                        stopConsent();
                        showToast(
                            'error',
                            'Unable to complete login. Please try again.',
                        );
                    } finally {
                        submitting.current = false;
                        setIsLocationLoading(false);
                    }
                },
                onError: (error) => {
                    stopConsent();
                    submitting.current = false;
                    setOtpModal(false);
                    clearAuthData();
                    setIsLocationLoading(false);
                    showToast(
                        'error',
                        error?.message ??
                            'Login failed. Please check your credentials.',
                    );
                },
            });
        } catch {
            stopConsent();
            submitting.current = false;
            setIsLocationLoading(false);
            clearAuthData();
            showToast(
                'error',
                'Unable to get your current location. Please try again.',
            );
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
        stopConsent();
        setOtpModal(false); // set otp modal state
    };

    /** Values consumed by LoginForm to render and operate the login flow. */
    return {
        receivedOtp,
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
        isPending: isPending || isLocationLoading,
    };
};

export default useLoginViewModel;
