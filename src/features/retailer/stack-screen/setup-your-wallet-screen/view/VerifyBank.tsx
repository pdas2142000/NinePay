import { View } from 'react-native';
import React from 'react';
import { SetupYourWalletStyles as styles } from './styles';
import useVerifyBankViewModel from '../viewmodel/useVerifyBankViewModel';
import { InputForm } from '@formsField/input-form/InputForm';
import { BusinessBankAccountBuilder } from '../builder/business-details.builder';
import Button from '@comp/button/Button';

interface VerifyBankProps {
    setShowWalletModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const VerifyBank: React.FC<VerifyBankProps> = ({ setShowWalletModal }) => {
    const { control, onSubmit, isPending } =
        useVerifyBankViewModel(setShowWalletModal);

    return (
        <View style={styles.np_verify_bank_container}>
            {BusinessBankAccountBuilder(control).map((item, index) => {
                if (item.type === 'text') {
                    return <InputForm {...item} key={index} />;
                }
                return null;
            })}
            <Button
                {...{
                    title: 'Submit',
                    onPress: onSubmit,
                    loading: isPending,
                    disabled: isPending,
                }}
            />
        </View>
    );
};

export default VerifyBank;
