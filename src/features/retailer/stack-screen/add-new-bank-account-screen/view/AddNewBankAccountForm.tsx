/** React Imports */
import React from 'react';
import { View } from 'react-native';

/** Libraries */
import { Control } from 'react-hook-form';

/** Local Imports */
import { AddNewBankAccountFormValue } from '../model/addNewBankAccount.model';
import { AddNewBankAccountBuilder } from '../builder/addNewBankAccount.builder';

/** Components */
import Button from '@comp/button';
import { InputForm } from '@formFields';

/** Styles */
import { AddNewBankAccountStyles as styles } from './styles';

/** Types */
interface AddNewBankAccountFormProps {
    control: Control<AddNewBankAccountFormValue>;
    onProceed: () => void;
}

/** Main Export */
const AddNewBankAccountForm: React.FC<AddNewBankAccountFormProps> = ({
    control,
    onProceed,
}) => {
    return (
        <>
            <View style={styles.np_form_container}>
                {AddNewBankAccountBuilder(control).map((item) => (
                    <InputForm {
                        ...item}
                        key={item.name}
                    />
                ))}
            </View>
            <Button
                title="Proceed"
                onPress={onProceed}
            />
        </>
    );
};

export default AddNewBankAccountForm;