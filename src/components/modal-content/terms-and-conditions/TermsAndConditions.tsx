/**React Imports */
import { Pressable, Text, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { TermsAndConditionsStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';
import useTermsAndConditionViewModel from '@viewmodels/auth-viewmodels/useTermsAndConditionViewModel';

/**Icon */
import CircleIcon from '@svgs/circle.svg';
import CheckIcon from '@svgs/check-circle.svg';

/**Components */
import Button from '@comp/button/Button';
import LoaderBox from '@comp/loader-box/LoaderBox';

/*Main Export*/
const TermsAndConditions: React.FC = () => {
    const {
        isChecked,
        setIsChecked,
        onAgreementSubmit,
        isLoading,
        isTermAndConditionLoading,
    } = useTermsAndConditionViewModel();

    return (
        <View style={styles.np_container}>
            <Text style={styles.title}>NinePay</Text>
            {isTermAndConditionLoading ? (
                <LoaderBox />
            ) : (
                <Text style={styles.text}>
                    Welcome to NinePay. By accessing or using the NinePay
                    application, you agree to comply with and be bound by the
                    following Terms & Conditions.
                    {'\n\n'}
                    1. You must provide accurate and complete information during
                    registration and KYC verification.
                    {'\n\n'}
                    2. You are responsible for maintaining the confidentiality
                    of your account credentials, including your password and
                    OTPs. Do not share them with anyone.
                    {'\n\n'}
                    3. NinePay may require identity verification using official
                    government-issued documents such as Aadhaar, PAN, or other
                    valid documents as permitted by applicable laws.
                    {'\n\n'}
                    4. All transactions initiated through the application are
                    subject to successful verification, regulatory requirements,
                    and availability of banking or payment partner services.
                    {'\n\n'}
                    5. Users must not use NinePay for any unlawful, fraudulent,
                    or unauthorized activities. Any misuse may result in
                    suspension or termination of the account.
                    {'\n\n'}
                    6. NinePay is not responsible for transaction delays or
                    failures caused by banks, payment gateways, network issues,
                    or circumstances beyond our reasonable control.
                    {'\n\n'}
                    7. We are committed to protecting your personal information.
                    Your data will be collected, processed, and stored in
                    accordance with our Privacy Policy and applicable data
                    protection laws.
                    {'\n\n'}
                    8. Fees, charges, limits, and services may change from time
                    to time. Continued use of the application constitutes
                    acceptance of such updates.
                    {'\n\n'}
                    9. NinePay reserves the right to modify, suspend, or
                    discontinue any feature or service without prior notice
                    where permitted by law.
                    {'\n\n'}
                    10. By using NinePay, you acknowledge that you have read,
                    understood, and agreed to these Terms & Conditions.
                </Text>
            )}

            <View style={styles.np_info_box}>
                <Pressable
                    onPress={() => setIsChecked(!isChecked)}
                    style={styles.np_info_footer_box}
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
                            I have read and agree to the{' '}
                            <Text style={styles.np_link_text}>
                                Terms & Conditions
                            </Text>
                            .
                        </Text>
                    </View>
                </Pressable>
                <Button
                    {...{
                        title: 'Continue',
                        onPress: onAgreementSubmit,
                        loading: isLoading,
                        disabled: isLoading || !isChecked,
                    }}
                />
            </View>
        </View>
    );
};

export default TermsAndConditions;
