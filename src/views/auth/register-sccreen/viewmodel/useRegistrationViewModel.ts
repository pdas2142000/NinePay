/**React import  */
import { useCallback, useEffect, useState } from 'react';

/**Liabary */
import { yupResolver } from '@hookform/resolvers/yup';
import { useFocusEffect } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import {
    startSmsHandling,
    retrieveVerificationCode,
} from '@eabdullazyanov/react-native-sms-user-consent';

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
    NewUserRegisterPayloadType,
    VarificationFormValues,
    VerifayAadharPayload,
    VerifayFiled,
    VerifayPanPayload,
    VerificationModelType,
} from '../model/register.model';
import { handleApiError, maskPhoneNumber } from '../../../../utils';
import { useToast } from '@context/toast-context/ToastContext';
import { OtpFormValues } from '@models/auth-models/otp.model';
import { OtpSchema } from '@formsCore/form-schemas';
import {
    useAadharOtpVerify,
    useAadharRegister,
    useEmailIdRegister,
    useMobileNumberRegister,
    useNewUserRegister,
    usePanVerify,
    useVerifyEmailIdRegister,
    useVerifyMobileNumberRegister,
} from '../api/register.query';

/**Main export */
const useRegistrationViewModel = () => {
    const [verifyModal, setVerifyModal] = useState<boolean>(false);
    const [termModel, setTermModel] = useState<boolean>(false);
    const [verifyType, setVerifyType] = useState<VerificationModelType | null>(
        null,
    );
    const [otpResponse, setOtpResponse] = useState<any>(null);
    const [verified, setVerified] = useState({
        phone: false,
        email: false,
        aadhaar_number: false,
    });
    const [newUserId, setNewUserId] = useState<string | null>(null);

    // console.log('verified', verified);

    /**
     * service api
     */
    const { mutate: mobileNumberRegister, isPending: isMobileNumberPending } =
        useMobileNumberRegister(); // phone number register request

    const { mutate: verifyPhoneNumber, isPending: isPhoneVerifyPending } =
        useVerifyMobileNumberRegister(); // phone number verify request

    const { mutate: EmailIdRegister, isPending: isEmailIdPending } =
        useEmailIdRegister(); // email id register request

    const { mutate: verifyEmailId, isPending: isEmailVerifyPending } =
        useVerifyEmailIdRegister(); // email id verify request

    const { mutate: aadharRegister, isPending: isAadharPending } =
        useAadharRegister(); // aadhar register request

    const { mutate: verifyAadhar, isPending: isAadharVerifyPending } =
        useAadharOtpVerify(); // aadhar verify request

    const { mutate: panVerify, isPending: isPanPending } = usePanVerify(); // pan verify request

    const { mutate: newUserRegister, isPending: isNewUserPending } =
        useNewUserRegister(); // New user request api after all verification complete

    /**
     * Custom Hooks
     */
    const { onScroll, scrollRef, scrollY } = useScrollHandler();

    /**
     * Auth store
     */
    const { header, subHeader, step, formData } = useAuthScreen();
    const { setVerificationStep, setRegistrationStep } = useAuthActions();

    /**
     * Context
     */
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
        setValue: otpSetValue,
    } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

    /**
     * Watch Phone Number and Email
     */
    const phoneNumber = watch('phone');
    const filedEmail = watch('email');
    const aadhaarNumber = watch('aadhaar_number');
    const panNumber = watch('pan_number');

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
        const payload: NewUserRegisterPayloadType = {
            role: formData.role ?? '',
            fullName: formData?.aadhaar_number?.data?.name ?? '',
            email: filedEmail ?? '',
            phone: phoneNumber ?? '',
            aadhaarNumber: aadhaarNumber ?? '',
            panNumber: panNumber ?? '',
            state: formData?.aadhaar_number?.data?.split_address?.state ?? '',
            city: formData?.aadhaar_number?.data?.split_address?.dist ?? '',
            pincode:
                String(
                    formData?.aadhaar_number?.data?.split_address?.pincode,
                ) ?? '',
            fullAddress: formData?.aadhaar_number?.data?.address ?? '',
            isEmailVerified: formData?.email?.isEmailVerified ?? false,
            isPhoneVerified: formData?.phone?.isPhoneVerified ?? false,
            gender: formData?.aadhaar_number?.data?.gender ?? '',
            dateOfBirth: formData?.aadhaar_number?.data?.dob ?? '',
            photoLink: formData?.aadhaar_number?.data?.photo_link ?? '',
        };

        newUserRegister(payload, {
            onSuccess: (res) => {
                setNewUserId(res?.userId);
                setTermModel(true);
                roleReset();
                verificationReset();
            },
            onError: (error) => {
                handleApiError(
                    error,
                    showToast,
                    error?.message ?? 'Something went wrong',
                );
            },
        });

        // replace('ThankYouScreen', {
        //     title: 'Registration Successful',
        //     subtext:
        //         'Your account has been created successfully. A temporary password has been sent to your registered email address.',
        // });
    };

    /**
     * Open term modal
     */
    const openTermModel = () => {
        setTermModel(true);
    };

    /**
     * Step based button text and action
     */
    const buttonText = step === 'SET_ROLE' ? 'Next' : 'Submit';
    const onSubmit = step === 'SET_ROLE' ? onRoleSubmit : onVerificationSubmit;

    /**
     * OTP Verifay Submit
     */
    const onSubmitOtp = otpSubmit((data) => {
        // store data in auth store replace original response
        if (verifyType === 'aadhaar_number') {
            const payload: VerifayAadharPayload = {
                refId: otpResponse?.data?.ref_id ?? '',
                otp: data.otp,
            };
            verifyAadhar(payload, {
                onSuccess: (res) => {
                    if (res?.status) {
                        setVerificationStep('aadhaar_number', res);
                    } else if (res?.statusCode === 400) {
                        showToast('error', res?.message);
                    }

                    otpReset();
                    showToast('success', 'OTP verified successfully');
                    setVerified((prev) => ({ ...prev, aadhaar_number: true }));
                    setInterval(() => {
                        setVerifyModal(false);
                        setVerified((prev) => ({
                            ...prev,
                            aadhaar_number: false,
                        }));
                    }, 1000);
                },
                onError: (error) => {
                    handleApiError(error, showToast, error?.message);
                },
            });
        } else if (verifyType === 'email') {
            const payload: VerifayFiled = {
                requestId: otpResponse?.requestId ?? '',
                otp: data.otp,
            };
            verifyEmailId(payload, {
                onSuccess: (res) => {
                    if (res?.isEmailVerified) {
                        setVerificationStep('email', res);
                    }

                    otpReset();
                    showToast('success', 'OTP verified successfully');
                    setVerified((prev) => ({ ...prev, email: true }));
                    setTimeout(() => {
                        setVerifyModal(false);
                        setVerified((prev) => ({ ...prev, email: false }));
                    }, 1000);
                },
                onError: (error) => {
                    handleApiError(error, showToast, error?.message);
                },
            });
        } else if (verifyType === 'phone') {
            const payload: VerifayFiled = {
                requestId: otpResponse?.requestId ?? '',
                otp: data.otp,
            };
            verifyPhoneNumber(payload, {
                onSuccess: (res) => {
                    otpReset();
                    if (res?.isPhoneVerified) {
                        setVerificationStep('phone', res);
                    }
                    showToast('success', 'OTP verified successfully');
                    setVerified((prev) => ({ ...prev, phone: true }));
                    setTimeout(() => {
                        setVerifyModal(false);
                        setVerified((prev) => ({ ...prev, phone: false }));
                    }, 1000);
                },
                onError: (error) => {
                    handleApiError(error, showToast);
                },
            });
        }
    });

    /**
     * Final Step Handler
     * @param type
     * @returns
     */
    const openVerifyModal = async (type: VerificationModelType) => {
        /**
         * Check for aadhaar number verification
         */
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
         * Send OTP Request to server
         */
        if (type === 'phone') {
            setVerifyModal(true);
            setVerifyType(type);
            mobileNumberRegister(
                {
                    mobile: value,
                },
                {
                    onSuccess: (res) => {
                        showToast('success', 'send otp successfully');
                        setOtpResponse(res);
                    },
                    onError: (error) => {
                        handleApiError(error, showToast, error?.message);
                        setVerifyModal(false);
                    },
                },
            );
        }

        if (type === 'email') {
            setVerifyModal(true);
            setVerifyType(type);

            EmailIdRegister(
                {
                    email: value,
                },
                {
                    onSuccess: (res) => {
                        showToast('success', 'send otp successfully');
                        setOtpResponse(res);
                    },
                    onError: (error) => {
                        handleApiError(error, showToast, error?.message);
                        setVerifyModal(false);
                    },
                },
            );
        }

        if (type === 'aadhaar_number') {
            setVerifyModal(true);
            setVerifyType(type);
            aadharRegister(
                {
                    aadhaar: value,
                },
                {
                    onSuccess: (res) => {
                        if (res?.status) {
                            showToast('success', 'send otp successfully');
                        } else if (res?.statusCode === 400) {
                            showToast('error', res?.message);
                            setVerifyModal(false);
                        }
                        setOtpResponse(res);
                    },
                    onError: (error) => {
                        handleApiError(error, showToast, error?.message);
                        setVerifyModal(false);
                    },
                },
            );
        }

        /**
         * Pan Verify Request
         */
        if (type === 'pan_number') {
            setVerifyModal(true);
            setVerifyType(type);

            const payload: VerifayPanPayload = {
                pan: value,
                name: formData?.aadhaar_number?.data?.name ?? '',
            };
            panVerify(payload, {
                onSuccess: (res) => {
                    if (res?.status) {
                        setVerificationStep('pan_number', res);
                        showToast(
                            'success',
                            formData?.pan_number?.data?.message ??
                                'PAN verified successfully',
                        );
                    } else if (res?.statusCode === 400) {
                        showToast('error', res?.message);
                        setVerifyModal(false);
                    }
                },
                onError: (error) => {
                    handleApiError(error, showToast, error?.message);
                    setVerifyModal(false);
                },
            });
        }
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

    /**
     * Auto fill otp
     */

    useEffect(() => {
        if (verifyType !== 'phone') {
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
    }, [verifyType, otpSetValue]);

    /**
     * Close model
     */
    const closeModel = () => {
        otpReset();
        setVerifyModal(false);
    };

    /**
     * Api response pending and verify request
     */
    const isVerificationOtpPending =
        isPhoneVerifyPending || isEmailVerifyPending || isAadharVerifyPending;
    const isRequestSend =
        isMobileNumberPending || isEmailIdPending || isAadharPending;

    return {
        onScroll,
        scrollRef,
        scrollY,
        onSubmit,
        buttonText,
        header,
        subHeader,
        step,
        newUserId,

        /**api response */
        isRequestSend,
        isVerificationOtpPending,
        verified,
        isPanPending,
        isNewUserPending,

        /*** role */
        roleControl,
        verificationControl,

        /**modal */
        openVerifyModal,
        closeModel,
        verifyModal,
        verifyType,
        setVerifyModal,
        termModel,
        setTermModel,
        openTermModel,
        getOtpMessage,

        /**otp */
        otpControl,
        onSubmitOtp,
        getVerificationSuccessMessage,

        panNumber,
    };
};
export default useRegistrationViewModel;
