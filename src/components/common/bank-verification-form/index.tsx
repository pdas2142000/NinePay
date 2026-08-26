/** React Imports */
import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

/** Libraries */
import { Control, FieldValues } from 'react-hook-form';

/** Components */
import { InputForm } from '@formFields';

/** Local Imports */
import {
    BankVerificationFieldsBuilder,
    VerifiedBankDetailsBuilder,
} from './bankVerification.builder';

/** Styles */
import { BankVerificationFormStyles as styles } from './styles';

export interface BankVerificationFormFields extends FieldValues {
    bank_account_number: string;
    ifsc_code: string;
    bank_account_name: string;
    bank_name: string;
    bank_branch_name: string;
    bank_branch_city: string;
    bank_branch_address: string;
}

interface BankVerificationFormProps<
    TFormValues extends BankVerificationFormFields,
> {
    control: Control<TFormValues>;
    onVerify: () => void;
    isVerified: boolean;
    isVerifying: boolean;
    containerStyle?: StyleProp<ViewStyle>;
}

/** Main Export */
const BankVerificationForm = <TFormValues extends BankVerificationFormFields,>({
    control,
    onVerify,
    isVerified,
    isVerifying,
    containerStyle,
}: BankVerificationFormProps<TFormValues>) => (

    <View style={[styles.np_container, containerStyle]}>
        {BankVerificationFieldsBuilder().map((item) => (
            <InputForm
                {...item}
                key={item.name}
                control={control}
                isVeifyBtnShow={
                    item.name === 'ifsc_code' || isVerified
                }
                isVerified={isVerified}
                isEditableWhenVerified
                openVerifyModal={
                    item.name === 'ifsc_code' ? onVerify : undefined
                }
                isLoading={item.name === 'ifsc_code' && isVerifying}
            />
        ))}
        {isVerified &&
            VerifiedBankDetailsBuilder().map((item) => (
                <InputForm
                    {...item}
                    key={item.name}
                    control={control}
                    isVeifyBtnShow
                    isVerified
                />
            ))}
    </View>
);

export default BankVerificationForm;
