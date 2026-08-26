/** React Imports */
import React from 'react';
import { View } from 'react-native';

/** Libraries */
import { Control } from 'react-hook-form';

/** Local Imports */
import { AddNewBankAccountFormValue } from '../model/addNewBankAccount.model';

/** Components */
import Button from '@comp/button';
import BankVerificationForm from '@comp/bank-verification-form';

/** Styles */
import { AddNewBankAccountStyles as styles } from './styles';

/** Types */
interface AddNewBankAccountFormProps {
    control: Control<AddNewBankAccountFormValue>;
    onProceed: () => void;
    onVerify: () => void;
    isBankDetailsVerified: boolean;
    isVerifying: boolean;
}

/** Main Export */
const AddNewBankAccountForm: React.FC<AddNewBankAccountFormProps> = ({
    control,
    onVerify,
    onProceed,
    isVerifying,
    isBankDetailsVerified,
}) => {

    return (
        <>
            <View style={styles.np_form_container}>
                <BankVerificationForm
                    control={control}
                    onVerify={onVerify}
                    isVerified={isBankDetailsVerified}
                    isVerifying={isVerifying}
                />
            </View>
            {isBankDetailsVerified && (
                <Button
                    title="Proceed"
                    onPress={onProceed}
                />
            )}
        </>
    );
};

export default AddNewBankAccountForm;
