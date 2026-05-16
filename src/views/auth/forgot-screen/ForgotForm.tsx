/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ForgotStyles as styles } from './styles';
import { ForgetBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';
import useForgotViewModel from '../../../viewmodels/auth-viewmodels/useForgotViewModel';

/**Components */
import Button from '../../../components/button/Button';

/*Main export*/
const ForgotForm: React.FC = () => {
    const { control, handleSubmit, onSubmit, isPending } = useForgotViewModel();

    return (
        <View style={styles.np_form_content}>
            {ForgetBuilder(control).map((item, index) => {
                if (item.type === 'text') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <Button
                {...{
                    title: 'Submit',
                    onPress: handleSubmit(onSubmit),
                    loading: isPending,
                    disabled: isPending,
                }}
            />
        </View>
    );
};

export default ForgotForm;
