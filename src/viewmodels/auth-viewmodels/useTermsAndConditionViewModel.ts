import { useState } from 'react';
import { navigate } from '../../navigation/navigationService';
import {
    useNewUserAgreeDeclaration,
    useNewUserRegister,
    useTermAndConditionPdf,
} from '@screens/auth/register-sccreen/api/register.query';
import { useToast } from '@context/toast-context/ToastContext';
import { NewUserRegisterPayloadType } from '@screens/auth/register-sccreen/model/register.model';
import { useAuthStore } from '../../store/auth/auth.store';
import { handleApiError } from '../../utils';
import combineLoading from '../../utils/combineLoading';

const useTermsAndConditionViewModel = () => {
    const { formData } = useAuthStore();

    const [isChecked, setIsChecked] = useState<boolean>(false);

    const { mutate: NewUserAgreeDeclarationApi, isPending: isAgreePending } =
        useNewUserAgreeDeclaration();
    const { mutate: newUserRegister, isPending: isNewUserPending } =
        useNewUserRegister(); // New user request api after all verification complete
    const { data: termAndConditionPdf, isLoading: isTermAndConditionLoading } =
        useTermAndConditionPdf();

    console.log('object', termAndConditionPdf);

    const { showToast } = useToast();

    const onAgreementSubmit = () => {
        const payload: NewUserRegisterPayloadType = {
            role: formData.role ?? '',
            fullName: formData?.aadhaar_number?.data?.name ?? '',
            email: formData?.email?.email ?? '',
            phone: formData?.phone?.phoneNumber ?? '',
            aadhaarNumber: formData?.aadhaar_number?.adhaarNumber ?? '',
            panNumber: formData?.pan_number?.panNumber ?? '',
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

        // 1. First register new user
        newUserRegister(payload, {
            onSuccess: (res) => {
                const userId = res?.userId;

                if (!userId) {
                    showToast('error', 'User ID not found');
                    return;
                }

                // 2. After registration success, submit declaration
                NewUserAgreeDeclarationApi(userId, {
                    onSuccess: () => {
                        showToast(
                            'success',
                            'Agreement submitted successfully',
                        );

                        // 3. Navigate only after declaration success
                        navigate('ThankYouScreen', {
                            title: 'Registration Successful',
                            subtext:
                                'Registration submitted successfully. Your account is now under review. You’ll receive a confirmation email from NinePay once your account is approved.',
                            buttonName: 'Go To Login',
                            onNavigate: () => navigate('LoginScreen'),
                        });
                    },

                    onError: (error) => {
                        handleApiError(
                            error,
                            showToast,
                            error?.message ?? 'Something went wrong',
                        );
                    },
                });
            },

            onError: (error) => {
                handleApiError(
                    error,
                    showToast,
                    error?.message ?? 'Something went wrong',
                );
            },
        });
    };

    return {
        isChecked,
        setIsChecked,
        onAgreementSubmit,
        isLoading: combineLoading(isAgreePending, isNewUserPending),
        isTermAndConditionLoading,
    };
};

export default useTermsAndConditionViewModel;
