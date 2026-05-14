/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useState } from 'react';

/*Local Import*/
import { TermsAndConditionsStyles as styles } from './styles';
import { useUserProfile } from '../../../context/user-profile-context/UserProfileContext';
import { config } from '../../../config/config';
import { colors, IconProps } from '../../../theme';

import CheckIcon from '@svgs/check.svg';

/*Components*/
import Button from '../../button/Button';

/*Liabary*/
import { useNavigation } from '@react-navigation/native';
import { WebView } from 'react-native-webview';

/*Main Export*/
const TermsAndConditions: React.FC = () => {
    const [isChecked, setIsChecked] = useState<boolean>(false);

    const Navigation = useNavigation<any>();
    const { user } = useUserProfile();
    const pdfUrl = `${config.API_URL}/api/v1/users/${user?.userId}/declaration/preview`;

    console.log('pdfUrl', pdfUrl);

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('ThankYouScreen');
    }, [Navigation]);

    return (
        <View style={styles.np_container}>
            <WebView source={{ uri: pdfUrl }} style={{ flex: 1 }} />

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
                    onPress: onNavigationScreen,
                    loading: false,
                    disabled: !isChecked,
                }}
            />
        </View>
    );
};

export default TermsAndConditions;
