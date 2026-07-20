import { useCallback, useState } from 'react';
import { replace } from '../../navigation/navigationService';

const useTermsAndConditionViewModel = () => {
    const [isChecked, setIsChecked] = useState<boolean>(false);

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
        // mutate(undefined, {
        //     onSuccess: () => {
        //         showToast('success', 'Agreement submitted successfully');
        //         setIsDocumentReviewModal(false);
        //         onNavigationScreen(
        //             'Registration Successful',
        //             'Your account has been created successfully. A temporary password has been sent to your registered email address.',
        //         );
        //     },
        //     onError: () => {
        //         showToast('error', 'Something went wrong');
        //     },
        // });
        onNavigationScreen(
            'Registration Successful',
            'Your account has been created successfully. A temporary password has been sent to your registered email address.',
        );
    };

    return {
        isChecked,
        setIsChecked,
        onAgreementSubmit,
    };
};

export default useTermsAndConditionViewModel;
