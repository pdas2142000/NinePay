import { useCallback, useState } from 'react';
import { replace } from '../../navigation/navigationService';
import { useNewUserAgreeDeclaration } from '@screens/auth/register-sccreen/api/register.query';
import { useToast } from '@context/toast-context/ToastContext';

const useTermsAndConditionViewModel = (userId: string | null) => {
    const [isChecked, setIsChecked] = useState<boolean>(false);
    const { mutate: NewUserAgreeDeclarationApi, isPending: isAgreePending } =
        useNewUserAgreeDeclaration();

    const { showToast } = useToast();

    const onNavigationScreen = useCallback(
        (title?: string, subtext?: string) => {
            replace('ThankYouScreen', {
                title: title,
                subtext: subtext,
                buttonName: 'Go To Login',
                screenName: 'LoginScreen',
            });
        },
        [],
    );

    const onAgreementSubmit = () => {
        NewUserAgreeDeclarationApi(userId, {
            onSuccess: () => {
                showToast('success', 'Agreement submitted successfully');
                onNavigationScreen(
                    'Registration Successful',
                    'Your account has been created successfully. A temporary password has been sent to your registered email address.',
                );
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
        isAgreePending
    };
};

export default useTermsAndConditionViewModel;
