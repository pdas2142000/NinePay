/**React Imports */
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useState } from 'react';

/*Local Import*/
import { TermsAndConditionsStyles as styles } from './styles';
import { config } from '../../../config/config';
import { colors, IconProps, isUat } from '../../../theme';
import { replace } from '../../../navigation/navigationService';

/**Services */
import { useAgreeDeclaration } from '@services/auth/auth.query';

/*Context */
import { useUserProfile } from '@context/user-profile-context/UserProfileContext';
import { useToast } from '@context/toast-context/ToastContext';

/**Icons */
import CheckIcon from '@svgs/check.svg';

/*Components*/
import Button from '../../common/button/Button';

/*Liabary*/
import Pdf from 'react-native-pdf';
import { isApiLocal } from '@services/config/serviceUrl';

interface TermsAndConditionsProps {
    setIsDocumentReviewModal: React.Dispatch<React.SetStateAction<boolean>>;
}

/*Main Export*/
const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({
    setIsDocumentReviewModal,
}) => {
    const [isChecked, setIsChecked] = useState<boolean>(false);

    const { user } = useUserProfile();
    const { mutate, isPending } = useAgreeDeclaration(user?.userId ?? '');
    const { showToast } = useToast();

    const pdfUrl =
        isUat && isApiLocal
            ? `${config.API_URL}:8080/api/v1/users/${user?.userId}/declaration/preview`
            : `${config.API_URL}/onboard/api/v1/users/${user?.userId}/declaration/preview`;

    const onNavigationScreen = useCallback(
        (title?: string, subtext?: string) => {
            replace('ThankYouScreen', {
                title: title,
                subtext: subtext,
            });
        },
        [],
    );

    const onAgreementSubmit = () => {
        mutate(undefined, {
            onSuccess: () => {
                showToast('success', 'Agreement submitted successfully');
                setIsDocumentReviewModal(false);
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

    return (
        <View style={styles.np_container}>
            <Pdf
                source={{
                    uri: pdfUrl,
                    cache: true,
                }}
                style={styles.np_pdf}
                trustAllCerts={false}
                enablePaging={false}
                enableRTL={false}
                horizontal={false}
                spacing={10}
                fitPolicy={0}
                renderActivityIndicator={() => (
                    <ActivityIndicator size="large" />
                )}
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
                        I accept{' '}
                        <Text style={{ color: colors.np_orange }}>
                            terms and conditions
                        </Text>
                    </Text>
                </TouchableOpacity>
            </View>
            <Button
                {...{
                    title: 'Final Submit',
                    onPress: onAgreementSubmit,
                    loading: isPending,
                    disabled: !isChecked,
                }}
            />
        </View>
    );
};

export default TermsAndConditions;
