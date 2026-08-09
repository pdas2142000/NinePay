/*React Imports */

/*Local Import */
import { OtpSchema } from '../../shared/schema/otp.schema';
import useScrollHandler from '@hooks/useScrollHandler';
import { OtpFormValues } from '../../otp-screen/model/otp.model';
import useOtpAutoFill from '../../shared/useOtpAutoFill';
import { useToast } from '@store/toast/toast.selector';
import { goBack, replace } from '../../../../navigation/navigationService';
import { useAuthActions } from '../../../../store/auth/auth.selector';

/**Liabaries */
import { useForm } from 'react-hook-form';
import { useRoute } from '@react-navigation/native';
import { yupResolver } from '@hookform/resolvers/yup';
import {
    useAadharOtpVerify,
    useVerifyEmailIdRegister,
    useVerifyMobileNumberRegister,
} from '../api/register.query';

/**
 * Verifies the OTP for a registration phone number, email address, or Aadhaar
 * number, then saves the verified response before returning to registration.
 */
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
                onError: () => {
                    showToast('error', 'Phone number verification failed.');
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
                onError: () => {
                    showToast('error', 'Email verification failed.');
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
                onError: () => {
                    showToast('error', 'Aadhaar verification failed.');
                },
            });
        }
    });

    /** Automatically fills the OTP when the user consents to reading the SMS. */
    useOtpAutoFill(setValue);

    const submitLoader =
        type === 'phone'
            ? isPhoneVerifyPending
            : type === 'email'
            ? isEmailVerifyPending
            : isAadharVerifyPending;

    /** Values consumed by VerifyOtpScreen for the selected registration check. */
    return {
        /** Scroll handler for the screen's animated header/content. */
        onScroll,
        /** Ref attached to the screen scroll container. */
        scrollRef,
        /** Animated scroll position used by the layout. */
        scrollY,
        /** Verification target received through navigation: phone, email, or Aadhaar. */
        type,
        /** Original phone, email, or Aadhaar value being verified. */
        value,
        /** Title configured by the previous registration step. */
        headerText,
        /** Supporting OTP instructions configured by the previous step. */
        subtext,
        /** API response containing the request/reference ID required for verification. */
        responseData,
        /** React Hook Form control used by the OTP input. */
        otpControl,
        /** Validates the OTP and calls the API for the selected verification target. */
        onSubmit,
        /** Loading state for only the verification request currently in progress. */
        submitLoader,
        /** User-facing reminders displayed below the OTP input. */
        OTP_HELP_POINTS,
    };
};

export default useVerifyOtpViewModel;
