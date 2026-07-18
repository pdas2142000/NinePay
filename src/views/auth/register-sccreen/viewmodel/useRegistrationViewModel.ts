/**React import  */
import { useCallback, useEffect, useState } from 'react';

/**Liabary */
import { yupResolver } from '@hookform/resolvers/yup';
import { useFocusEffect } from '@react-navigation/native';
import { useForm } from 'react-hook-form';

/**Hook */
import useScrollHandler from '@hooks/useScrollHandler';

/**Local Import */
import {
    RegisterRoleSchema,
    VerificationFieldsSchema,
} from '../RegisterSchema';
import {
    useAuthScreen,
    useAuthActions,
} from '../../../../store/auth/auth.selector';
import {
    VarificationFormValues,
    VerificationModelType,
} from '../model/register.model';
import { maskPhoneNumber } from '../../../../utils';
import { useToast } from '@context/toast-context/ToastContext';
import { OtpFormValues } from '@models/auth-models/otp.model';
import { OtpSchema } from '@formsCore/form-schemas';
import { replace } from '../../../../navigation/navigationService';
import { useMobileNumberRegister } from '../api/register.query';

const OTP_TIMER = 60;

/**Main export */
const useRegistrationViewModel = () => {
    const [verifyModal, setVerifyModal] = useState<boolean>(false);
    const [verifyType, setVerifyType] = useState<VerificationModelType | null>(
        null,
    );

    /**
     * Re-send state
     */
    const [timer, setTimer] = useState<number>(OTP_TIMER);
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);
    const [isSuccess, setIsSuccess] = useState<boolean>(false); //remove after api integrated
    const [isLoading, setIsLoading] = useState<boolean>(false); //remove after api integrated

    /**
     * service api
     */

    const { mutate: mobileNumberRegister, isPending: isMobileNumberPending } =
        useMobileNumberRegister();

    const { onScroll, scrollRef, scrollY } = useScrollHandler();
    const { header, subHeader, step, formData } = useAuthScreen();
    const { setVerificationStep, setRegistrationStep, clearFormData } =
        useAuthActions();
    const { showToast } = useToast();

    /**
     * Role Form Hook
     */
    const {
        control: roleControl,
        handleSubmit: roleSubmit,
        reset: roleReset,
    } = useForm<{
        role: string;
    }>({
        resolver: yupResolver(RegisterRoleSchema),
        mode: 'onChange',
    });

    /**
     * Verifay Form Hook
     */
    const {
        control: verificationControl,
        watch,
        trigger,
        getValues,
        reset: verificationReset,
        clearErrors,
        setError,
    } = useForm<VarificationFormValues>({
        resolver: yupResolver(VerificationFieldsSchema),
        mode: 'onChange',
    });

    /**
     * Otp Form Hook
     */
    const {
        control: otpControl,
        handleSubmit: otpSubmit,
        reset: otpReset,
    } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

    const phoneNumber = watch('phone');
    const filedEmail = watch('email');

    /**
     * Initial State
     */
    useFocusEffect(
        useCallback(() => {
            setRegistrationStep();
            setVerifyModal(false);
            roleReset();
            verificationReset();
        }, [setRegistrationStep, roleReset, verificationReset]),
    );

    /**
     * Role Submit
     */
    const onRoleSubmit = roleSubmit((data) => {
        console.log('data', data);
        if (step === 'SET_ROLE') {
            setVerificationStep('role', data.role);
        }
    });

    /**
     * Final Submit button all data save in personal details api
     */
    const onVerificationSubmit = () => {
        const { phone, email, aadhaar_number, pan_number } = formData;
        if (!phone || !email || !aadhaar_number || !pan_number) {
            showToast('error', 'All fields are mandatory');
            return;
        }
        roleReset();
        verificationReset();

        replace('ThankYouScreen', {
            title: 'Registration Successful',
            subtext:
                'Your account has been created successfully. A temporary password has been sent to your registered email address.',
        });
        clearFormData();
    };

    /**
     * Rovle based menupulation
     */
    const buttonText = step === 'SET_ROLE' ? 'Next' : 'Submit';
    const onSubmit = step === 'SET_ROLE' ? onRoleSubmit : onVerificationSubmit;

    /**
     * OTP Verifay Submit
     */
    const onSubmitOtp = otpSubmit((data) => {
        setIsSuccess(true);

        otpReset();

        // store data in auth store replace original response
        if (verifyType === 'aadhaar_number') {
            setVerificationStep('aadhaar_number', data.otp);
        } else if (verifyType === 'email') {
            setVerificationStep('email', data.otp);
        } else if (verifyType === 'phone') {
            setVerificationStep('phone', data.otp);
        }
    });

    /**
     * Remove after integrated api this is just for demo full flow
     */
    useEffect(() => {
        if (!isSuccess) return;
        const closeTimer = setTimeout(() => {
            setVerifyModal(false);
            setIsSuccess(false);
        }, 3000);

        return () => clearTimeout(closeTimer);
    }, [isSuccess]);

    /**
     * Final Step Handler
     * @param type
     * @returns
     */
    const openVerifyModal = async (type: VerificationModelType) => {
        if (type === 'pan_number' && !getValues('aadhaar_number')) {
            setError('aadhaar_number', {
                type: 'manual',
                message: 'Please enter and verify your Aadhaar number first.',
            });
            return;
        }

        clearErrors('aadhaar_number');

        const isValid = await trigger(type);

        if (!isValid) return;
        const value = getValues(type);

        /**
         * call otp initial api here
         */
        if (type === 'phone') {
            mobileNumberRegister(
                {
                    mobile: value,
                },
                {
                    onSuccess: () => {
                        setVerifyModal(true);
                        setVerifyType(type);
                        showToast('success', 'send otp successfully');
                    },
                },
            );
        }
        /**
         * remove after api call
         */
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 5000);
    };

    /**
     * Get OTP Message
     * @param type
     * @returns
     */
    const getOtpMessage = (type: VerificationModelType | null) => {
        switch (type) {
            case 'phone':
                return `An OTP has been sent to your registered mobile number ${maskPhoneNumber(
                    phoneNumber ?? '',
                )}. Please enter it below to continue.`;

            case 'email':
                return `An OTP has been sent to your registered email ${filedEmail}. Please enter it below to continue.`;

            case 'aadhaar_number':
                return 'An OTP has been sent to your Aadhaar-linked mobile number. Please enter it below to continue.';

            case 'pan_number':
                return null;

            default:
                return null;
        }
    };

    /**
     * Get Verification Success Message
     * @param type
     * @returns
     */
    const getVerificationSuccessMessage = (
        type: VerificationModelType | null,
    ) => {
        switch (type) {
            case 'phone':
                return 'Your mobile number has been verified successfully.';

            case 'email':
                return 'Your email address has been verified successfully.';

            case 'aadhaar_number':
                return 'Your Aadhaar has been verified successfully.';

            case 'pan_number':
                return 'Your PAN has been verified successfully.';

            default:
                return 'Verification completed successfully.';
        }
    };

    useEffect(() => {
        if (!verifyModal) return;

        if (timer === 0) {
            setIsResendDisabled(false);
            return;
        }
        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [verifyModal, timer]);

    const handleResendOtp = () => {
        setTimer(60);
        setIsResendDisabled(true);
    };

    return {
        onScroll,
        scrollRef,
        scrollY,
        onSubmit,
        buttonText,
        header,
        subHeader,
        step,

        isMobileNumberPending,

        /*** role */
        roleControl,
        verificationControl,

        /**modal */
        openVerifyModal,
        verifyModal,
        verifyType,
        setVerifyModal,
        getOtpMessage,

        /**otp */
        otpControl,
        onSubmitOtp,
        handleResendOtp,
        timer,
        isResendDisabled,
        isSuccess,
        getVerificationSuccessMessage,
        isLoading,
    };
};
export default useRegistrationViewModel;
