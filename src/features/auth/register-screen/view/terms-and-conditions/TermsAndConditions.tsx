/** React Imports */
import React, { Dispatch, SetStateAction } from 'react';
import { Linking, Pressable, Text, View } from 'react-native';

/** Icons */
import CircleIcon from '@svgs/circle.svg';
import CheckIcon from '@svgs/check-circle.svg';
import DocumentIcon from '@svgs/document-fill.svg';
import RightIcon from '@svgs/right.svg';

/** Components */
import Button from '@comp/button';

/** Styles */
import { colors, IconProps } from '@theme';
import { TermsAndConditionsStyles as styles } from './styles';

const TERMS_AND_CONDITIONS_URL = 'https://ninepay.in/terms-and-conditions/';

interface TermsAndConditionsProps {
    isChecked: boolean;
    setIsChecked: Dispatch<SetStateAction<boolean>>;
    onAgreementSubmit: () => void;
    isLoading: boolean;
}

/* Main Export */
const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({
    isChecked, 
    setIsChecked,
    onAgreementSubmit,
    isLoading,
}) => {
    const openTermsAndConditions = () => {
        Linking.openURL(TERMS_AND_CONDITIONS_URL).catch((error) => {
            console.warn('Unable to open Terms & Conditions:', error);
        });
    };

    return (
        <View style={styles.np_container}>
            <View style={styles.np_summary_card}>
                <View style={styles.np_summary_header}>
                    <View style={styles.np_icon_box}>
                        <DocumentIcon
                            {...IconProps(21)}
                            fill={colors.np_primary}
                        />
                    </View>
                    <View style={styles.np_heading_box}>
                        <Text style={styles.np_title}>Before you continue</Text>
                        <Text style={styles.np_subtitle}>
                            Please review this short summary
                        </Text>
                    </View>
                </View>

                <Text style={styles.np_summary_text}>
                    By creating a NinePay account, you agree to use the platform
                    and its banking, payment and digital services responsibly.
                    You confirm that the information you provide is accurate and
                    that your account activity will follow applicable service,
                    security, KYC and regulatory requirements.
                </Text>

                <Text style={styles.np_summary_text}>
                    Transactions, settlements, service availability, limits,
                    charges and account access may be governed by NinePay's
                    policies and its banking or service partners. Please read
                    the complete terms before giving your consent.
                </Text>

                <Pressable
                    onPress={openTermsAndConditions}
                    style={({ pressed }) => [
                        styles.np_read_more_button,
                        pressed && styles.np_pressed,
                    ]}
                    accessibilityRole="link"
                    accessibilityLabel="Read full Terms and Conditions on the NinePay website"
                >
                    <Text style={styles.np_read_more_text}>
                        Read full Terms & Conditions
                    </Text>
                    <RightIcon {...IconProps(16)} fill={colors.np_primary} />
                </Pressable>
            </View>

            <View style={styles.np_info_box}>
                <Pressable
                    onPress={() => setIsChecked((checked) => !checked)}
                    style={({ pressed }) => [
                        styles.np_info_footer_box,
                        pressed && styles.np_pressed,
                    ]}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: isChecked }}
                    accessibilityLabel="I have read and agree to the Terms and Conditions"
                >
                    {isChecked ? (
                        <CheckIcon
                            {...IconProps(20)}
                            fill={colors.np_primary}
                        />
                    ) : (
                        <CircleIcon
                            {...IconProps(20)}
                            fill={colors.np_primary + '33'}
                        />
                    )}
                    <View style={styles.np_info_text_box}>
                        <Text style={styles.np_info_footer_text}>
                            I have read and agree to the Terms & Conditions.
                        </Text>
                    </View>
                </Pressable>
                <Button
                    {...{
                        title: 'Agree & Continue',
                        onPress: onAgreementSubmit,
                        loading: isLoading,
                        disabled: isLoading || !isChecked,
                        topMargin: 14,
                    }}
                />
            </View>
        </View>
    );
};

export default TermsAndConditions;
