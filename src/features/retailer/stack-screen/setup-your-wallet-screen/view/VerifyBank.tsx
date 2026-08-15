/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import useVerifyBankViewModel from '../viewmodel/useVerifyBankViewModel';
import { BusinessBankAccountBuilder } from '../builder/business-details.builder';

/**Components */
import { InputForm } from '@formFields';
import Button from '@comp/button';

/**Styles */
import { SetupYourWalletStyles as styles } from './styles';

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
