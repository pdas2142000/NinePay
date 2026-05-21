/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import { InputForm } from '../../../../components/forms/fields';
import { BusinessDetailsBuilder } from '../../../../components/forms/core/form-builders/businessDetailsBuilder';
import useSetupYourWallet from '../../../../viewmodels/content-viewmodels/useSetupYourWallet';

/**Components */
import Button from '../../../../components/button/Button';

/**Main Export */
const SetupYourWalletForm: React.FC = () => {
    const { control, handleSubmit, onSubmit } = useSetupYourWallet();

    return (
        <View style={styles.np_form_container}>
            {BusinessDetailsBuilder(control).map((item, index) => {
                if (item.type === 'text') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <Button
                {...{
                    title: 'Submit',
                    onPress: handleSubmit(onSubmit),
                    loading: false,
                    disabled: false,
                }}
            />
        </View>
    );
};

export default SetupYourWalletForm;
