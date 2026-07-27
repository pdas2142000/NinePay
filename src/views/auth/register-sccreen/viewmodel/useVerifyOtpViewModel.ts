import { OtpSchema } from '@formsCore/form-schemas';
import { yupResolver } from '@hookform/resolvers/yup';
import useScrollHandler from '@hooks/useScrollHandler';
import { OtpFormValues } from '@models/auth-models/otp.model';
import { useRoute } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import {
    startSmsHandling,
    retrieveVerificationCode,
} from '@eabdullazyanov/react-native-sms-user-consent';
import { useEffect } from 'react';
import {
    useAadharOtpVerify,
    useVerifyEmailIdRegister,
    useVerifyMobileNumberRegister,
} from '../api/register.query';
import { navigate } from '../../../../navigation/navigationService';
import { useAuthActions } from '../../../../store/auth/auth.selector';
import { useToast } from '@context/toast-context/ToastContext';

const useVerifyOtpViewModel = () => {
    const route = useRoute<any>();
    const { type, value, headerText, subtext, responseData } = route.params;

    /**
     * Custom Hooks
     */
    const { onScroll, scrollRef, scrollY } = useScrollHandler();
    const { setVerificationStep } = useAuthActions();
    const { showToast } = useToast();

    /**
     * service api
     */
    const { mutate: verifyPhoneNumber, isPending: isPhoneVerifyPending } =
        useVerifyMobileNumberRegister(); // phone number verify request
    const { mutate: verifyEmailId, isPending: isEmailVerifyPending } =
        useVerifyEmailIdRegister(); // email id verify request
    const { mutate: verifyAadhar, isPending: isAadharVerifyPending } =
        useAadharOtpVerify(); // aadhar verify request

    /**
     * Otp Form Hook
     */
    const {
        control: otpControl,
        handleSubmit: otpSubmit,
        reset: otpReset,
        setValue: otpSetValue,
    } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

    const onSubmit = otpSubmit((data) => {
        if (type === 'phone') {
            const payload = {
                requestId: responseData.requestId,
                otp: data.otp,
            };
            verifyPhoneNumber(payload, {
                onSuccess: (res) => {
                    if (res?.isPhoneVerified) {
                        setVerificationStep('phone', {
                            ...res,
                            phoneNumber: value,
                        });
                        otpReset();
                        navigate('ThankYouScreen', {
                            title: 'Phone Number Verified',
                            subtext: `Your Phone number has been verified successfully.`,
                            buttonName: 'Verify Your Email',
                            onNavigate: () => navigate('VerifyScreen'),
                            type: 'register',
                        });
                    } else {
                        showToast('error', 'Invalid OTP');
                    }
                },
                onError: (error) => {
                    console.log('error', error);
                },
            });
        } else if (type === 'email') {
            const payload = {
                requestId: responseData.requestId ?? '',
                otp: data.otp,
            };
            verifyEmailId(payload, {
                onSuccess: (res) => {
                    if (res?.isEmailVerified) {
                        setVerificationStep('email', {
                            ...res,
                            email: value,
                        });
                        otpReset();
                        navigate('ThankYouScreen', {
                            title: 'Email Id Verified',
                            subtext: `Your Email Id has been verified successfully.`,
                            buttonName: 'Verify Your Aadhaar Number',
                            onNavigate: () => navigate('VerifyScreen'),
                            type: 'register',
                        });
                    } else showToast('error', 'Invalid OTP');
                },
                onError: (error) => {
                    console.log('error', error);
                },
            });
        } else if (type === 'aadhaar_number') {
            const payload = {
                refId: responseData?.data?.ref_id ?? '',
                otp: data.otp,
            };
            verifyAadhar(payload, {
                onSuccess: (res) => {
                    if (res?.status) {
                        setVerificationStep('aadhaar_number', {
                            ...res,
                            adhaarNumber: value,
                        });
                        otpReset();
                        navigate('ThankYouScreen', {
                            title: 'Aadhaar Number Verified',
                            subtext: `Your Aadhaar number has been verified successfully.`,
                            buttonName: 'Verify Your Pan Number',
                            onNavigate: () => navigate('VerifyScreen'),
                            type: 'register',
                        });
                    } else {
                        showToast('error', res?.message);
                    }
                },
                onError: (error) => {
                    console.log('error', error);
                },
            });
        }
    });

    /**
     * Auto fill otp
     */

    useEffect(() => {
        if (type !== 'phone') {
            return;
        }
        /**
         * Start SMS Consent Listener
         */
        const stopListening = startSmsHandling((event) => {
            /**
             * Full SMS
             */
            const sms = event?.sms || '';
            if (sms) {
                /**
                 * Remove spaces
                 * Example:
                 * 518 386 -> 518386
                 */
                const cleanedSms = sms.replace(/\s/g, '');
                /**
                 * Extract OTP
                 */
                const extractedOtp = retrieveVerificationCode(cleanedSms, 6);
                if (extractedOtp) {
                    otpSetValue('otp', extractedOtp);
                }
            }
        });

        return () => {
            stopListening();
        };
    }, [type, otpSetValue]);

    const submitLoader =
        type === 'phone'
            ? isPhoneVerifyPending
            : type === 'email'
            ? isEmailVerifyPending
            : isAadharVerifyPending;

    return {
        onScroll,
        scrollRef,
        scrollY,

        // Route params
        type,
        value,
        headerText,
        subtext,
        responseData,

        // Otp Form Hook
        otpControl,
        onSubmit,

        // Loader
        submitLoader,
    };
};

export default useVerifyOtpViewModel;
