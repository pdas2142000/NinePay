/**React Imports */
import { Text } from 'react-native';
import React from 'react';

/**Local Import */
import { AddMoneyOptionsStyles as styles } from './styles';

/**Main Export */
const OnlineInfo = () => {
    return (
        <>
            <Text style={styles.np_modal_desc}>
                Add money instantly to your wallet using our secure online
                payment system.
            </Text>
            <Text style={styles.np_section_title}>How it works</Text>
            <Text style={styles.np_bullet}>
                • Enter the amount you want to add to your wallet.
            </Text>
            <Text style={styles.np_bullet}>
                • Choose your preferred payment method.
            </Text>
            <Text style={styles.np_bullet}>
                • Complete the payment securely.
            </Text>
            <Text style={styles.np_bullet}>
                • Your wallet balance will be updated automatically after a
                successful payment.
            </Text>
            <Text style={styles.np_section_title}>
                Supported payment methods
            </Text>
            <Text style={styles.np_bullet}>• UPI</Text>
            <Text style={styles.np_bullet}>• Debit Card</Text>
            <Text style={styles.np_bullet}>• Credit Card</Text>
            <Text style={styles.np_bullet}>• Net Banking</Text>
            <Text style={styles.np_section_title}>Important information</Text>
            <Text style={styles.np_bullet}>
                • Wallet balance is added only after successful payment
                confirmation.
            </Text>
            <Text style={styles.np_bullet}>
                • Payments are usually instant but may occasionally take a few
                minutes.
            </Text>
            <Text style={styles.np_bullet}>
                • Please do not close the app during payment processing.
            </Text>
            <Text style={styles.np_bullet}>
                • If payment is deducted but balance is not updated, wait a few
                minutes and refresh.
            </Text>
            <Text style={styles.np_bullet}>
                • Failed or cancelled payments will not be credited.
            </Text>
            <Text style={styles.np_bullet}>
                • Contact support if the issue persists.
            </Text>
        </>
    );
};

export default OnlineInfo;
