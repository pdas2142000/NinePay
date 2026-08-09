/*React Imports */
import { useEffect, useState } from 'react';

/**Local Import */
import { VerificationFieldsSchema } from '../schema/register.schema';
import { useToast } from '@store/toast/toast.selector';
import { useAuthStore } from '../../../../store/auth/auth.store';
import { handleApiError, maskPhoneNumber } from '../../../../utils';
import { navigate } from '../../../../navigation/navigationService';
import { useAuthActions } from '../../../../store/auth/auth.selector';
import {
    VarificationFormValues,
    VerificationModelType,
} from '../model/register.model';
import {
    useAadharRegister,
    useEmailIdRegister,
    useMobileNumberRegister,
    usePanVerify,
} from '../api/register.query';

/**Liabary */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import useScrollHandler from '@hooks/useScrollHandler';

/**
 * Coordinates registration identity verification. It validates one field at a
 * time, starts its API check, stores successful results, and opens the terms
 * modal only after phone, email, Aadhaar, and PAN are all verified.
 */
const useVerifyViewModel = () => {
    const [verificationType, setVerificationType] =
        useState<VerificationModelType | null>(null);
    const [termModel, setTermModel] = useState<boolean>(false);

    /** Custom Hooks */
    const { onScroll, scrollRef, scrollY } = useScrollHandler();
    const { showToast } = useToast();
    const { formData } = useAuthStore();
    const { setVerificationStep } = useAuthActions();

    /** service api*/
    const { mutate: mobileNumberRegister, isPending: isMobileNumberPending } =
        useMobileNumberRegister(); // phone number register request
    const { mutate: EmailIdRegister, isPending: isEmailIdPending } =
        useEmailIdRegister(); // email id register request
    const { mutate: aadharRegister, isPending: isAadharPending } =
        useAadharRegister(); // aadhar register request
    const { mutate: panVerify, isPending: isPanPending } = usePanVerify(); // pan verify request

    /**Verifay Form Hook */
    const {
        control: verificationControl,
        getValues,
        trigger,
        setError,
        clearErrors,
        setValue,
    } = useForm<VarificationFormValues>({
        resolver: yupResolver(VerificationFieldsSchema),
        mode: 'onChange',
    });

    const clickVerifyBtn = async (type: VerificationModelType) => {
        /**
         * Check for aadhaar number verification
         */
        if (type === 'pan_number') {
            if (!formData?.aadhaar_number) {
                setError('aadhaar_number', {
                    type: 'manual',
                    message: 'Please verify your Aadhaar number first.',
                });
                showToast('error', 'Please verify your Aadhaar number first.');
                return;
            }
            clearErrors('aadhaar_number');
        }
        let field: keyof VarificationFormValues;

        switch (type) {
            case 'phone':
                field = 'phone';
                break;

            case 'email':
                field = 'email';
                break;

            case 'aadhaar_number':
                field = 'aadhaar_number';
                break;

            case 'pan_number':
                field = 'pan_number';
                break;

            default:
                return;
        }

        // Validate only the selected field
        const isValid = await trigger(field);

        if (!isValid) {
            return;
        }

        setVerificationType(type);

        const value = getValues(field);

        if (type === 'phone') {
            mobileNumberRegister(
                { mobile: value },
                {
                    onSuccess: (res) => {
                        if (res?.status) {
                            navigate('VerifyOtpScreen', {
                                type: 'phone',
                                value: value,
                                headerText: 'Verify Phone Number',
                                subtext: `Enter the 6-digit OTP sent to your mobile number ${maskPhoneNumber(
                                    value,
                                )}. Please do not share this OTP with anyone.`,
                                responseData: res,
                            });
                            setVerificationType(null);
                        } else {
                            showToast('error', 'Something went wrong');
                        }
                    },
                    onError: (err) => {
                        setVerificationType(null);
                        showToast(
                            'error',
                            err?.message || 'Something went wrong',
                        );
                    },
                },
            );
        } else if (type === 'email') {
            EmailIdRegister(
                { email: value },
                {
                    onSuccess: (res) => {
                        if (res?.status) {
                            navigate('VerifyOtpScreen', {
                                type: 'email',
                                value: value,
                                headerText: 'Verify Your Email',
                                subtext: `Enter the 6-digit OTP sent to your email address ${value}. Please do not share this OTP with anyone.`,
                                responseData: res,
                            });
                            setVerificationType(null);
                        } else {
                            showToast('error', 'Something went wrong');
                        }
                    },
                    onError: (err) => {
                        setVerificationType(null);
                        showToast(
                            'error',
                            err?.message || 'Something went wrong',
                        );
                    },
                },
            );
        } else if (type === 'aadhaar_number') {
            aadharRegister(
                {
                    aadhaar: value,
                },
                {
                    onSuccess: (res) => {
                        if (res?.status) {
                            navigate('VerifyOtpScreen', {
                                type: 'aadhaar_number',
                                value: value,
                                headerText: 'Verify Aadhaar Number',
                                subtext:
                                    'Enter the 6-digit OTP sent to your Aadhaar-linked mobile number. Please do not share this OTP with anyone.',
                                responseData: res,
                            });
                            setVerificationType(null);
                        } else {
                            showToast(
                                'error',
                                res?.message || 'Something went wrong',
                            );
                        }
                    },
                    onError: (err) => {
                        setVerificationType(null);
                        showToast(
                            'error',
                            err?.message || 'Something went wrong',
                        );
                    },
                },
            );
        } else if (type === 'pan_number') {
            const payload = {
                pan: value,
                name: formData?.aadhaar_number?.data?.name ?? '',
            };
            panVerify(payload, {
                onSuccess: (res) => {
                    if (res?.status) {
                        setVerificationStep('pan_number', {
                            ...res,
                            panNumber: value,
                        });
                        navigate('ThankYouScreen', {
                            title: 'Pan Number Verified',
                            subtext: `Your Pan number has been verified successfully.`,
                            buttonName: 'Continue',
                            onNavigate: () => navigate('VerifyScreen'),
                            type: 'pan',
                        });
                    } else {
                        showToast('error', res?.message);
                    }
                },
                onError: (error) => {
                    handleApiError(
                        error,
                        showToast,
                        error?.message || 'Something went wrong',
                    );
                },
            });
        }
    };

    const FinalSubmit = () => {
        const { phone, email, aadhaar_number, pan_number } = formData;
        if (!phone || !email || !aadhaar_number || !pan_number) {
            showToast('error', 'Please verify all fields to continue');
            return;
        }
        setTimeout(() => setTermModel(true), 500);
    };

    // Only clicked field will show loader
    const isFieldLoading = (field: VerificationModelType) => {
        return (
            (field === 'phone' &&
                verificationType === 'phone' &&
                isMobileNumberPending) ||
            (field === 'email' &&
                verificationType === 'email' &&
                isEmailIdPending) ||
            (field === 'aadhaar_number' &&
                verificationType === 'aadhaar_number' &&
                isAadharPending) ||
            (field === 'pan_number' &&
                verificationType === 'pan_number' &&
                isPanPending)
        );
    };

    useEffect(() => {
        setValue('phone', formData?.phone?.phoneNumber ?? '');
        setValue('email', formData?.email?.email ?? '');
        setValue(
            'aadhaar_number',
            formData?.aadhaar_number?.adhaarNumber ?? '',
        );
        setValue('pan_number', formData?.pan_number?.panNumber ?? '');
    }, [formData, setValue]);

    /** Values consumed by VerifyScreen for identity verification and terms UI. */
    return {
        /** Scroll handler for the screen's animated header/content. */
        onScroll,
        /** Ref attached to the screen scroll container. */
        scrollRef,
        /** Animated scroll position used by the layout. */
        scrollY,
        /** Validates and starts verification for the chosen identity field. */
        clickVerifyBtn,
        /** React Hook Form control for phone, email, Aadhaar, and PAN fields. */
        verificationControl,
        /** Checks that all four verifications are complete before opening terms. */
        FinalSubmit,
        /** Returns loading state for one field without blocking other fields. */
        isFieldLoading,
        /** Whether the terms-and-conditions modal is visible. */
        termModel,
        /** Lets the view open or close the terms-and-conditions modal. */
        setTermModel,
    };
};
export default useVerifyViewModel;
