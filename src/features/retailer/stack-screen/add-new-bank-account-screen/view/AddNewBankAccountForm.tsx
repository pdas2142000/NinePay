/** React Imports */
import React from 'react';
import { View } from 'react-native';

/** Libraries */
import { Control } from 'react-hook-form';

/** Local Imports */
import { AddNewBankAccountFormValue } from '../model/addNewBankAccount.model';
import {
    AddNewBankDetailsBuilder,
    AddNewBankVerificationBuilder,
} from '../builder/addNewBankAccount.builder';

/** Components */
import Button from '@comp/button';
import { InputForm } from '@formFields';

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
                {AddNewBankVerificationBuilder(
                    control,
                    isBankDetailsVerified,
                ).map((item) => (
                    <InputForm
                        {...item}
                        key={item.name}
                        openVerifyModal={
                            item.name === 'ifsc_code' ? onVerify : undefined
                        }
                        isLoading={
                            item.name === 'ifsc_code'
                                ? isVerifying
                                : false
                        }
                    />
                ))}
                {isBankDetailsVerified &&
                    AddNewBankDetailsBuilder(control).map((item) => (
                        <InputForm {...item} key={item.name} />
                    ))}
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