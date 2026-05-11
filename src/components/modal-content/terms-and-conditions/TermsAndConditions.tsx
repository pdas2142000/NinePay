/**React Imports */
import { View, Text } from 'react-native';
import React, { useCallback } from 'react';

/*Local Import*/
import { TermsAndConditionsStyles as styles } from './styles';
import { colors } from '../../../theme';

/*Components*/
import Button from '../../button/Button';
import StatusButton from '../../status-button/StatusButton';

/*Liabary*/
import { useNavigation } from '@react-navigation/native';

/*Types*/
interface termsAndConditionsProps {
    closeModal: () => void;
}

/*Main Export*/
const TermsAndConditions: React.FC<termsAndConditionsProps> = ({
    closeModal,
}) => {
    const Navigation = useNavigation<any>();

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('ThankYouScreen');
    }, [Navigation]);

    return (
        <View style={styles.np_container}>
            <Text style={styles.np_paragraph}>
                Welcome to NinePay. By accessing or using the NinePay
                application and services, you agree to comply with and be bound
                by the following Terms & Conditions. Please read them carefully
                before using our platform.
            </Text>

            <Text style={styles.np_heading}>1. Acceptance of Terms</Text>
            <Text style={styles.np_paragraph}>
                By registering with NinePay, you confirm that the information
                provided by you is accurate, complete, and up to date. You agree
                to use the platform only for lawful purposes and in accordance
                with applicable financial regulations.
            </Text>

            <Text style={styles.np_heading}>2. User Eligibility</Text>
            <Text style={styles.np_paragraph}>
                You must be at least 18 years old and legally capable of
                entering into binding agreements to use NinePay services.
            </Text>

            <Text style={styles.np_heading}>3. Account Security</Text>
            <Text style={styles.np_paragraph}>
                Users are responsible for maintaining the confidentiality of
                login credentials, OTPs, PINs, and transaction details. NinePay
                shall not be liable for unauthorized access caused by user
                negligence.
            </Text>

            <Text style={styles.np_heading}>4. KYC Verification</Text>
            <Text style={styles.np_paragraph}>
                Users may be required to complete Know Your Customer (KYC)
                verification by submitting valid identification documents. All
                submitted documents must be genuine and valid.
            </Text>

            <Text style={styles.np_heading}>5. Transactions</Text>
            <Text style={styles.np_paragraph}>
                NinePay provides digital financial services including money
                transfers, bill payments, and wallet-related services.
                Transactions once completed may not be reversible unless
                required under applicable law.
            </Text>

            <Text style={styles.np_heading}>6. Privacy Policy</Text>
            <Text style={styles.np_paragraph}>
                NinePay values your privacy and protects your personal data in
                accordance with applicable data protection laws. User data may
                be securely stored and processed for service-related purposes.
            </Text>

            <Text style={styles.np_heading}>7. Prohibited Activities</Text>
            <Text style={styles.np_paragraph}>
                Users shall not use NinePay for fraudulent, illegal, or
                unauthorized activities including money laundering, identity
                theft, or suspicious financial transactions.
            </Text>

            <Text style={styles.np_heading}>8. Service Availability</Text>
            <Text style={styles.np_paragraph}>
                NinePay strives to provide uninterrupted services; however, we
                do not guarantee continuous availability due to maintenance,
                technical issues, or third-party service interruptions.
            </Text>

            <Text style={styles.np_heading}>9. Limitation of Liability</Text>
            <Text style={styles.np_paragraph}>
                NinePay shall not be held responsible for losses arising from
                network failures, unauthorized access, incorrect user inputs, or
                circumstances beyond our reasonable control.
            </Text>

            <Text style={styles.np_heading}>10. Changes to Terms</Text>
            <Text style={styles.np_paragraph}>
                NinePay reserves the right to modify these Terms & Conditions at
                any time. Updated terms will be reflected within the application
                and continued usage constitutes acceptance of the revised terms.
            </Text>

            <Text style={styles.np_heading}>11. Contact Us</Text>
            <Text style={styles.np_paragraph}>
                For any questions or support regarding these Terms & Conditions,
                please contact the NinePay support team through the official
                application support channels.
            </Text>
            <View style={styles.np_footer_wrapper}>
                <Button
                    {...{
                        title: 'Accept',
                        onPress: onNavigationScreen,
                        loading: false,
                        disabled: false,
                    }}
                />
                <StatusButton
                    {...{
                        onPress: closeModal,
                        Color: colors.np_error + '12',
                        textColor: colors.np_error,
                        text: 'Decline',
                    }}
                />
            </View>
        </View>
    );
};

export default TermsAndConditions;
