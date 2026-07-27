import { useState } from 'react';
import { navigate } from '../../navigation/navigationService';
import { useNewUserAgreeDeclaration } from '@screens/auth/register-sccreen/api/register.query';
import { useToast } from '@context/toast-context/ToastContext';

const useTermsAndConditionViewModel = (userId: string | null) => {
    const [isChecked, setIsChecked] = useState<boolean>(false);
    const { mutate: NewUserAgreeDeclarationApi, isPending: isAgreePending } =
        useNewUserAgreeDeclaration();

    const { showToast } = useToast();

    const onAgreementSubmit = () => {
        NewUserAgreeDeclarationApi(userId, {
            onSuccess: () => {
                showToast('success', 'Agreement submitted successfully');
                navigate('ThankYouScreen', {
                    title: 'Registration Successful',
                    subtext: `Registration submitted successfully. Your account is now under review. You’ll receive a confirmation email from NinePay once your account is approved`,
                    buttonName: 'Go To Login',
                    onNavigate: () => navigate('LoginScreen'),
                });
            },
            onError: () => {
                showToast('error', 'Something went wrong');
            },
        });
    };

    return {
        isChecked,
        setIsChecked,
        onAgreementSubmit,
        isAgreePending,
    };
};

export default useTermsAndConditionViewModel;
