/**React Imports */
import { Text } from 'react-native';
import React from 'react';

/**Local Import */
import { AddMoneyOptionsStyles as styles } from './styles';

/**Mian Export */
const UseOfBankAccount = () => {
    return (
        <>
            <Text style={styles.np_modal_desc}>
                Transfer money to the NinePay bank account provided below. After
                completing the transfer, submit your deposit details for
                verification. Once verified, the amount will be credited to your
                wallet.
            </Text>

            <Text style={styles.np_section_title}>Steps to Recharge</Text>

            <Text style={styles.np_bullet}>
                • Transfer the desired amount to the provided NinePay bank
                account.
            </Text>
            <Text style={styles.np_bullet}>
                • Save the transaction receipt or payment confirmation.
            </Text>
            <Text style={styles.np_bullet}>
                • Fill in the required deposit details accurately.
            </Text>
            <Text style={styles.np_bullet}>• Upload your payment receipt.</Text>
            <Text style={styles.np_bullet}>
                • Submit your request for verification.
            </Text>
            <Text style={styles.np_bullet}>
                • After successful verification, the amount will be added to
                your wallet.
            </Text>
            <Text style={styles.np_section_title}>Required Details</Text>
            <Text style={styles.np_bullet}>
                • Deposit Mode – Select the payment method used.
            </Text>
            <Text style={styles.np_bullet}>
                • Transaction Date – Select the date of the transfer.
            </Text>
            <Text style={styles.np_bullet}>
                • Amount – Enter the exact amount transferred.
            </Text>
            <Text style={styles.np_bullet}>
                • Depositor Name – Enter the account holder's name used for the
                transfer.
            </Text>
            <Text style={styles.np_bullet}>
                • Branch Location – Enter the bank branch location (if
                applicable).
            </Text>
            <Text style={styles.np_bullet}>
                • IFSC Code – Enter the branch IFSC code (if applicable).
            </Text>
            <Text style={styles.np_bullet}>
                • Receipt – Upload a clear image or screenshot of the
                transaction.
            </Text>
            <Text style={styles.np_bullet}>
                • Remarks – Add additional information if required (optional).
            </Text>

            <Text style={styles.np_section_title}>Important Notes</Text>

            <Text style={styles.np_bullet}>
                • Transfer money only to the bank account displayed in the app.
            </Text>
            <Text style={styles.np_bullet}>
                • Ensure the submitted details match your transaction receipt.
            </Text>
            <Text style={styles.np_bullet}>
                • Upload a clear and readable receipt or payment screenshot.
            </Text>
            <Text style={styles.np_bullet}>
                • Incorrect or incomplete information may delay verification.
            </Text>
            <Text style={styles.np_bullet}>
                • Keep your transaction receipt until the wallet amount is
                credited.
            </Text>
            <Text style={styles.np_bullet}>
                • Contact support if your recharge is not verified within the
                expected time.
            </Text>
        </>
    );
};

export default UseOfBankAccount;
