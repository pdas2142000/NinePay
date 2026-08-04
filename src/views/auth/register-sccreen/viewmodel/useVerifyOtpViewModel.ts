/*React Imports */
import { useEffect } from 'react';

/*Local Import */
import { OtpSchema } from '@formsCore/form-schemas';
import useScrollHandler from '@hooks/useScrollHandler';
import { OtpFormValues } from '@models/auth-models/otp.model';
import { useToast } from '@context/toast-context/ToastContext';
import { goBack, replace } from '../../../../navigation/navigationService';
import { useAuthActions } from '../../../../store/auth/auth.selector';

/**Liabaries */
import { useForm } from 'react-hook-form';
import { useRoute } from '@react-navigation/native';
import { yupResolver } from '@hookform/resolvers/yup';
import {
    startSmsHandling,
    retrieveVerificationCode,
} from '@eabdullazyanov/react-native-sms-user-consent';
import {
    useAadharOtpVerify,
    useVerifyEmailIdRegister,
    useVerifyMobileNumberRegister,
} from '../api/register.query';

/** Main Export */
const useVerifyOtpViewModel = () => {
    const route = useRoute<any>();
    const { type, value, headerText, subtext, responseData } = route.params;
    const { onScroll, scrollRef, scrollY } = useScrollHandler();
    const { setVerificationStep } = useAuthActions();
    const { showToast } = useToast();

    const OTP_HELP_POINTS = [
        `Make sure the ${
            type === 'phone'
                ? 'mobile number'
                : type === 'email'
                ? 'email'
                : 'Aadhaar number'
        } you entered is correct`,
        'Check your network signal or Wi-Fi connection',
        'SMS/Mail delivery may take a few moments— please wait',
        `Entered the wrong ${
            type === 'phone'
                ? 'mobile number'
                : type === 'email'
                ? 'email'
                : 'Aadhaar number'
        }? Tap "Go Back" to re-enter it`,
    ];

    /**service api*/
    const { mutate: verifyPhoneNumber, isPending: isPhoneVerifyPending } =
        useVerifyMobileNumberRegister(); // phone number verify request
    const { mutate: verifyEmailId, isPending: isEmailVerifyPending } =
        useVerifyEmailIdRegister(); // email id verify request
    const { mutate: verifyAadhar, isPending: isAadharVerifyPending } =
        useAadharOtpVerify(); // aadhar verify request

    /**Otp Form Hook*/
    const {
        control: otpControl,
        handleSubmit: otpSubmit,
        reset: otpReset,
        setValue,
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
                        replace('ThankYouScreen', {
                            title: 'Phone Number Verified',
                            subtext: `Your Phone number has been verified successfully.`,
                            buttonName: 'Continue',
                            onNavigate: goBack,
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
                        replace('ThankYouScreen', {
                            title: 'Email Id Verified',
                            subtext: `Your Email Id has been verified successfully.`,
                            buttonName: 'Continue',
                            onNavigate: goBack,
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
                        replace('ThankYouScreen', {
                            title: 'Aadhaar Number Verified',
                            subtext: `Your Aadhaar number has been verified successfully.`,
                            buttonName: 'Continue',
                            onNavigate: goBack,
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

    /**Auto fill otp*/

    useEffect(() => {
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
                    setValue('otp', extractedOtp);
                }
            }
        });

        return () => {
            stopListening();
        };
    }, [type, setValue]);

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

        // Constants
        OTP_HELP_POINTS,
    };
};

export default useVerifyOtpViewModel;
