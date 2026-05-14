/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useState } from 'react';

/*Local Import*/
import { TermsAndConditionsStyles as styles } from './styles';
import { useUserProfile } from '../../../context/user-profile-context/UserProfileContext';
import { config } from '../../../config/config';
import { colors, IconProps } from '../../../theme';
import { useToast } from '../../../context/toast-context/ToastContext';
import { useAgreeDeclaration } from '../../../viewmodels/auth-viewmodels/registerViewmodels';

/**Icons */
import CheckIcon from '@svgs/check.svg';

/*Components*/
import Button from '../../button/Button';

/*Liabary*/
import { useNavigation } from '@react-navigation/native';
import { WebView } from 'react-native-webview';

interface TermsAndConditionsProps {
    setIsDocumentReviewModal: React.Dispatch<React.SetStateAction<boolean>>;
}

/*Main Export*/
const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({
    setIsDocumentReviewModal,
}) => {
    const [isChecked, setIsChecked] = useState<boolean>(false);

    const Navigation = useNavigation<any>();
    const { user } = useUserProfile();
    const { mutate, isPending } = useAgreeDeclaration(user?.userId ?? '');
    const { showToast } = useToast();

    const pdfUrl = `${config.API_URL}/api/v1/users/${user?.userId}/declaration/preview`;

    const onNavigationScreen = useCallback(() => {
        Navigation.replace('ThankYouScreen');
    }, [Navigation]);

    const onAgreementSubmit = () => {
        mutate(undefined, {
            onSuccess: () => {
                showToast('success', 'Agreement submitted successfully');
                setIsDocumentReviewModal(false);
                onNavigationScreen();
            },
            onError: () => {
                showToast('error', 'Something went wrong');
            },
        });
    };

    return (
        <View style={styles.np_container}>
            <WebView
                source={{
                    uri: `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
                        pdfUrl,
                    )}`,
                }}
                style={{ flex: 1 }}
                javaScriptEnabled
                domStorageEnabled
                startInLoadingState
                scalesPageToFit={true}
                setBuiltInZoomControls={true}
                setDisplayZoomControls={false}
            />

            <View style={styles.np_checkbox_wrapper}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => setIsChecked(!isChecked)}
                    style={styles.np_checked_box}
                >
                    <View
                        style={[
                            styles.np_checkbox,
                            {
                                borderColor: isChecked
                                    ? colors.np_primary
                                    : colors.np_gray,
                            },
                        ]}
                    >
                        {isChecked && (
                            <CheckIcon
                                {...IconProps(12)}
                                fill={colors.np_primary}
                            />
                        )}
                    </View>
                    <Text style={styles.np_text}>
                        By accepting you agree to the terms and conditions
                    </Text>
                </TouchableOpacity>
            </View>
            <Button
                {...{
                    title: 'Accept',
                    onPress: onAgreementSubmit,
                    loading: isPending,
                    disabled: !isChecked,
                }}
            />
        </View>
    );
};

export default TermsAndConditions;
