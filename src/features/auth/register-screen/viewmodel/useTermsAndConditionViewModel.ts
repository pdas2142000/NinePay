/** React Imports */
import { useMemo, useState } from 'react';

/** Local Imports */
import { handleApiError } from '../../../../utils';
import combineLoading from '../../../../utils/combineLoading';
import { useAuthStore } from '../../../../store/auth/auth.store';
import { navigate } from '../../../../navigation/navigationService';
import { useToast } from '@store/toast/toast.selector';
import {
    useNewUserAgreeDeclaration,
    useNewUserRegister,
    useTermAndConditionPdf,
} from '@features/auth/register-screen/api/register.query';
import { NewUserRegisterPayloadType } from '@features/auth/register-screen/model/register.model';
import { getPdfViewerHtml } from '../../../../components/modal-content/terms-and-conditions/pdfViewerHtml';

/**
 * Builds the final registration payload from verified store data, creates the
 * user, records declaration acceptance, and prepares the terms PDF for view.
 */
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

    /**
     * Creates the user only after all registration details are verified, then
     * records their declaration acceptance before showing the success screen.
     */
    const onAgreementSubmit = () => {
        /** Maps verified registration-store values to the user-create API payload. */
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

    /** Values consumed by TermsAndConditions to display and accept the agreement. */
    return {
        /** Whether the user has ticked the declaration acceptance checkbox. */
        isChecked,
        /** Updates the checkbox state from the terms screen. */
        setIsChecked,
        /** Creates the user and submits their agreement acceptance. */
        onAgreementSubmit,
        /** True while either user creation or declaration acceptance is running. */
        isLoading: combineLoading(isAgreePending, isNewUserPending),
        /** True while the terms PDF URL is being fetched. */
        isTermAndConditionLoading,
        /** HTML wrapper used to render the terms PDF inside the WebView. */
        htmlContent,
        /** Direct presigned URL of the latest terms-and-conditions PDF. */
        pdfUrl,
    };
};

export default useTermsAndConditionViewModel;
