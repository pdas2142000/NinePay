/**React Imports */
import { useEffect, useState } from 'react';

/**Local Imports */
import { combineLoading } from '@utils';
import { OtpSchema } from '../../shared/schema/otp.schema';
import {
    OtpFormValues,
    OtpScreenProps,
    RegisterDeviceRequest,
} from '../model/otp.model';
import useOtpAutoFill from '../../shared/useOtpAutoFill';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { DecodedUser } from '@store/auth-session/authSession.type';
import { useToast } from '@store/toast/toast.selector';
import { useAuthOtp } from '@store/auth-otp/authOtp.selector';

/** Library*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import DeviceInfo from 'react-native-device-info';
import { jwtDecode } from 'jwt-decode';

/**Services */
import {
    useAddFCM,
    useOtpVerificationQuery,
    useResendOTPQuery,
} from '../api/otp.query';
import { getFCMTokenOnly } from '@core/media/notification.service';
import { getLocationDeviceInfo } from '@core/media/location.service';
import { ResendFormValues } from '../../login-screen/model/login.model';

/**
 * Handles login OTP verification, resend timing, automatic SMS entry, and
 * device-token registration before completing the authenticated login.
 */
const useOtpViewModel = ({
    isForgotPassword,
    receivedOtp,
    externalSmsConsent,
}: OtpScreenProps) => {
    const [fcmToken, SetFcmToken] = useState<string>('');
    const [isLocationLoading, setIsLocationLoading] = useState<boolean>(false);
    const [deviceInfo, setDeviceInfo] = useState({
        systemName: '',
        ipAddress: '',
        userAgent: null,
        os: '',
        deviceType: '',
    });

    /**
     * Form Hook
     */
    const { control, handleSubmit, setValue } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

    const { mutate, isPending: isOtpVerificationPending } =
        useOtpVerificationQuery();
    const { mutate: ResendOtp, isPending: isResendPending } =
        useResendOTPQuery();
    const { mutate: AddFCM, isPending: isAddFCMPending } = useAddFCM();
    const { authData, setAuthData, clearAuthData } = useAuthOtp();

    /**
     * States
     */
    const [timer, setTimer] = useState<number>(authData?.resendTime || 60);
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

    /**
     * Context
     */
    const { login } = useAuth();
    const { showToast } = useToast();

    useEffect(() => {
        const loadDeviceInfo = async () => {
            try {
                const ipAddress = await DeviceInfo.getIpAddress();
                const systemName = DeviceInfo.getSystemName();

                setDeviceInfo({
                    systemName,
                    ipAddress,
                    // userAgent: DeviceInfo.getUserAgent(),
                    userAgent: null,
                    os: DeviceInfo.getSystemVersion(),
                    deviceType: DeviceInfo.getDeviceType(),
                });
            } catch (error) {
                console.log('[OtpScreen] Device information error:', error);
            }
        };

        loadDeviceInfo();
    }, []);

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
        const payload: ResendFormValues = {
            username: authData?.username,
            session: authData?.sessionId,
        };

        ResendOtp(payload, {
            onSuccess: (res) => {
                setAuthData((prev) => ({
                    ...prev,
                    sessionId: res.session,
                }));
                showToast('success', 'Resend OTP successful');
                setTimer(authData?.resendTime || 60);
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

    useEffect(() => {
        const fetchToken = async () => {
            const token = await getFCMTokenOnly();
            SetFcmToken(token || '');
        };
        fetchToken();
    }, []);

    /**
     * Submit Handler
     */
    const onSubmit = async (data: OtpFormValues) => {
        setIsLocationLoading(true);

        try {
            const locationInfo = await getLocationDeviceInfo();
            const payload = {
                otp: data.otp,
                session: authData?.sessionId,
                username: authData?.username,
                deviceInfo: {
                    ...locationInfo,
                    ...deviceInfo,
                },
            };

            mutate(payload, {
                onSuccess: async (res) => {
                    if (isForgotPassword) {
                        return;
                    }

                    const token = res?.accessToken;
                    const idToken = res?.idToken;

                    if (!token) {
                        showToast(
                            'error',
                            'OTP verified, but the login token was not received. Please try again.',
                        );
                        return;
                    }

                    try {
                        /**
                         * Establish the authenticated session first. AppNavigation reacts to
                         * this token and replaces AuthStack with MainStack immediately.
                         */
                        await login({ token, user: res || null });
                        showToast('success', 'OTP verified successfully');
                        clearAuthData();

                        /** Device registration is optional and must not block authentication. */
                        if (!idToken) {
                            return;
                        }

                        const decoded = jwtDecode<DecodedUser>(idToken);

                        const fcmPayload: RegisterDeviceRequest = {
                            userId: decoded['custom:user_id'],
                            userType: decoded['cognito:groups']?.[0] || '',
                            fcmToken,
                            platform: 'ANDROID',
                            deviceId: await DeviceInfo.getUniqueId(),
                            appVersion: DeviceInfo.getVersion(),
                        };

                        AddFCM(fcmPayload, {
                            onError: () => undefined,
                        });
                    } catch (error) {
                        /** Session is already active; decoding/FCM failures are non-blocking. */
                        console.warn(
                            'Post-login device registration failed',
                            error,
                        );
                    }
                },

                onError: (error) => {
                    showToast(
                        'error',
                        error?.message ??
                            'OTP verification failed. Please try again.',
                    );
                },
            });
        } catch {
            showToast(
                'error',
                'Unable to get your current location. Please try again.',
            );
        } finally {
            setIsLocationLoading(false);
        }
    };

    /** Automatically fills the OTP when the user consents to reading the SMS. */
    useOtpAutoFill(setValue, !externalSmsConsent);
    useEffect(() => {
        if (receivedOtp) setValue('otp', receivedOtp, { shouldValidate: true });
    }, [receivedOtp, setValue]);

    /** Values consumed by OtpScreen for verification, resend, and loading UI. */
    return {
        /** React Hook Form control used by the six-digit OTP field. */
        control,
        /** Remaining seconds before the user can request another OTP. */
        timer,
        /** Prevents resend until the countdown has completed. */
        isResendDisabled,
        /** Wraps onSubmit with OTP schema validation. */
        handleSubmit,
        /** Verifies the OTP and completes login after device registration. */
        onSubmit,
        /** Requests a new OTP, updates the session, and restarts the timer. */
        handleResendOtp,
        /** True while OTP verification or device registration is running. */
        isPending: combineLoading(
            isOtpVerificationPending,
            isAddFCMPending,
            isLocationLoading,
        ),
        /** True while the resend-OTP request is running. */
        isResendPending,
    };
};

export default useOtpViewModel;
