/** React Imports */
import { useMemo, useState } from 'react';

/** Local Imports */
import { handleApiError } from '../../utils';
import combineLoading from '../../utils/combineLoading';
import { useAuthStore } from '../../store/auth/auth.store';
import { navigate } from '../../navigation/navigationService';
import { useToast } from '@context/toast-context/ToastContext';
import {
    useNewUserAgreeDeclaration,
    useNewUserRegister,
    useTermAndConditionPdf,
} from '@screens/auth/register-sccreen/api/register.query';
import { NewUserRegisterPayloadType } from '@screens/auth/register-sccreen/model/register.model';
import { getPdfViewerHtml } from '../../components/modal-content/terms-and-conditions/pdfViewerHtml';

/** View Model */
const useTermsAndConditionViewModel = () => {
    const { formData } = useAuthStore();
    const [isChecked, setIsChecked] = useState<boolean>(false);

    const { mutate: NewUserAgreeDeclarationApi, isPending: isAgreePending } =
        useNewUserAgreeDeclaration();
    const { mutate: newUserRegister, isPending: isNewUserPending } =
        useNewUserRegister();
    // New user request api after all verification complete
    const { data: termAndConditionPdf, isLoading: isTermAndConditionLoading } =
        useTermAndConditionPdf();

    const { showToast } = useToast();

    const onAgreementSubmit = () => {
        /**Payload */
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
                                "Thank you for joining NinePay! Your account is now under review, and we'll notify you via email as soon as it's approved",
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

    const pdfUrl = termAndConditionPdf?.url ?? '';

    const htmlContent = useMemo(() => getPdfViewerHtml(pdfUrl), [pdfUrl]);

    return {
        isChecked,
        setIsChecked,
        onAgreementSubmit,
        isLoading: combineLoading(isAgreePending, isNewUserPending),
        isTermAndConditionLoading,
        htmlContent,
        pdfUrl,
    };
};

export default useTermsAndConditionViewModel;
