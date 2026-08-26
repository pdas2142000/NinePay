/** React Imports */
import React from 'react';
import { View } from 'react-native';

/** Libraries */
import { Control } from 'react-hook-form';

/** Local Imports */
import { SetupYourWalletFormValue } from '../../model/setupYourWallet.model';

/** Components */
import BankVerificationForm from '@comp/bank-verification-form';
import SectionHeader from '@comp/section-header';

/** Styles */
import { SetupYourWalletStyles as styles } from '../styles';

interface BankDetailsSectionProps {
    control: Control<SetupYourWalletFormValue>;
    onVerify: () => void;
    isVerified: boolean;
    isVerifying: boolean;
}

const BankDetailsSection: React.FC<BankDetailsSectionProps> = ({
    control,
    onVerify,
    isVerified,
    isVerifying,
}) => (
    <>
        <SectionHeader
            title="Banking Details"
            subtitle="Verify your bank account to continue wallet activation."
            style={styles.np_section_heading}
        />
        <View style={styles.np_input_container}>
            <BankVerificationForm
                control={control}
                onVerify={onVerify}
                isVerified={isVerified}
                isVerifying={isVerifying}
            />
        </View>
    </>
);

export default BankDetailsSection;
