/**React Imports */
import { useEffect, useMemo, useState } from 'react';

/**Local Imports */
import { maskPhoneNumber } from '../../../../utils/maskPhone';
import { OtpSchema } from '../../shared/schema/otp.schema';
import {
    OtpFormValues,
    OtpScreenProps,
    RegisterDeviceRequest,
} from '../model/otp.model';
import { handleApiError } from '../../../../utils/handleApiError';
import combineLoading from '../../../../utils/combineLoading';
import useOtpAutoFill from '../../shared/useOtpAutoFill';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { DecodedUser } from '@store/auth-session/authSession.type';
import { useToast } from '@store/toast/toast.selector';
import { useAuthOtp } from '@store/auth-otp/authOtp.selector';

/** Liabary*/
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
import { getFCMTokenOnly } from '@services/media/notification.service';
import { ResendFormValues } from '../../login-screen/model/login.model';

/**
 * Handles login OTP verification, resend timing, automatic SMS entry, and
 * device-token registration before completing the authenticated login.
 */
const useOtpViewModel = ({ isForgotPassword }: OtpScreenProps) => {
    const [fcmToken, SetFcmToken] = useState<string>('');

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
                handleApiError(
                    error,
                    showToast,
                    'Resend OTP failed. Please try again.',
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
    const onSubmit = (data: OtpFormValues) => {
        const payload = {
            otp: data.otp,
            session: authData?.sessionId,
            username: authData?.username,
        };

        mutate(payload, {
            onSuccess: async (res) => {
                if (isForgotPassword) {
                    return;
                }

                const token = res?.accessToken;
                const idToken = res?.idToken;

                if (!token || !idToken) return;

                try {
                    const decoded = jwtDecode<DecodedUser>(idToken);

                    /**
                     * Persist the authenticated session before calling any protected API.
                     * login() also sets the Axios bearer token, so AddFCM receives the
                     * access token in its Authorization header instead of returning 401.
                     */
                    await login({ token, user: res || null });

                    const fcmPayload: RegisterDeviceRequest = {
                        userId: decoded['custom:user_id'],
                        userType: decoded['cognito:groups']?.[0] || '',
                        fcmToken,
                        platform: 'ANDROID',
                        deviceId: await DeviceInfo.getUniqueId(),
                        appVersion: DeviceInfo.getVersion(),
                    };

                    AddFCM(fcmPayload, {
                        onSuccess: () => {
                            showToast('success', 'OTP verified successfully');
                            clearAuthData();
                        },
                        onError: () => {
                            /** The user is already logged in; FCM registration is optional. */
                            showToast('success', 'OTP verified successfully');
                            clearAuthData();
                        },
                    });
                } catch (error) {
                    handleApiError(
                        error,
                        showToast,
                        'Unable to complete OTP verification. Please try again.',
                    );
                }
            },

            onError: (error) => {
                handleApiError(
                    error,
                    showToast,
                    'OTP verification failed. Please try again.',
                );
            },
        });
    };

    /**
     * Masked Phone Number
     */
    const maskedNumber = useMemo(() => {
        return maskPhoneNumber(authData?.phoneNumber);
    }, [authData?.phoneNumber]);

    /** Automatically fills the OTP when the user consents to reading the SMS. */
    useOtpAutoFill(setValue);

    /** Values consumed by OtpScreen for verification, resend, and loading UI. */
    return {
        /** React Hook Form control used by the six-digit OTP field. */
        control,
        /** Remaining seconds before the user can request another OTP. */
        timer,
        /** Safely masked mobile number for display in the OTP message. */
        maskedNumber,
        /** Prevents resend until the countdown has completed. */
        isResendDisabled,
        /** Wraps onSubmit with OTP schema validation. */
        handleSubmit,
        /** Verifies the OTP and completes login after device registration. */
        onSubmit,
        /** Requests a new OTP, updates the session, and restarts the timer. */
        handleResendOtp,
        /** True while OTP verification or device registration is running. */
        isPending: combineLoading(isOtpVerificationPending, isAddFCMPending),
        /** True while the resend-OTP request is running. */
        isResendPending,
    };
};

export default useOtpViewModel;
