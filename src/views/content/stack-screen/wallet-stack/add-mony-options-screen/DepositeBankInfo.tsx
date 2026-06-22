/**React Imports */
import { Text } from 'react-native';
import React from 'react';

/**Local Import */
import { AddMoneyOptionsStyles as styles } from './styles';

/**Mian Export */
const DepositeBankInfo = () => {
    return (
        <>
            <Text style={styles.np_modal_desc}>
                Deposit money into the provided bank account and submit your
                deposit details to receive wallet balance after verification.
            </Text>
            <Text style={styles.np_section_title}>How it works</Text>
            <Text style={styles.np_bullet}>
                • Deposit money into the provided bank account.
            </Text>
            <Text style={styles.np_bullet}>
                • Keep your deposit receipt or transaction proof.
            </Text>
            <Text style={styles.np_bullet}>
                • Fill in all required deposit details.
            </Text>
            <Text style={styles.np_bullet}>
                • Submit your request for verification.
            </Text>
            <Text style={styles.np_bullet}>
                • Once approved, the amount will be credited to your wallet.
            </Text>
            <Text style={styles.np_section_title}>Required Information</Text>
            <Text style={styles.np_bullet}>
                • Deposit Mode — Select how the deposit was completed.
            </Text>
            <Text style={styles.np_bullet}>
                • Branch Location — Enter the bank branch location.
            </Text>
            <Text style={styles.np_bullet}>
                • Deposit Receipt — Upload a clear image of the receipt.
            </Text>
            <Text style={styles.np_bullet}>
                • Deposit Date — Select the date of deposit.
            </Text>
            <Text style={styles.np_bullet}>
                • IFSC Code — Enter the branch IFSC code.
            </Text>
            <Text style={styles.np_bullet}>
                • Depositor Name — Enter the name used during deposit.
            </Text>
            <Text style={styles.np_bullet}>
                • Amount — Enter the exact deposited amount.
            </Text>
            <Text style={styles.np_bullet}>
                • Note — Add extra information if required (optional).
            </Text>
            <Text style={styles.np_section_title}>Important Information</Text>
            <Text style={styles.np_bullet}>
                • Ensure all details match your receipt.
            </Text>
            <Text style={styles.np_bullet}>
                • Receipt images must be clear and readable.
            </Text>
            <Text style={styles.np_bullet}>
                • Incorrect details may delay verification.
            </Text>
            <Text style={styles.np_bullet}>
                • Wallet credit will be processed after successful review.
            </Text>
            <Text style={styles.np_bullet}>
                • Keep your original receipt until the wallet is credited.
            </Text>
            <Text style={styles.np_bullet}>
                • Contact support if verification takes longer than expected.
            </Text>
        </>
    );
};

export default DepositeBankInfo;
