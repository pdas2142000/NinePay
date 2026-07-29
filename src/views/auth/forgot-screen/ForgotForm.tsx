/**React Imports */
import { StyleSheet, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { goBack } from '../../../navigation/navigationService';
import useForgotViewModel from '../../../viewmodels/auth-viewmodels/useForgotViewModel';

/** Styles */
import { colors, ms } from '../../../theme';

/**Components */
import StatusButton from '@comp/status-button/StatusButton';
import { InputForm } from '../../../components/forms/fields';
import Button from '../../../components/common/button/Button';
import { ForgetBuilder } from '../../../components/forms/core';

/*Main export*/
const ForgotForm: React.FC = () => {

    const {
        control, // react-hook-form control
        handleSubmit, // form submit handler
        onSubmit, // forgot password submit function
        isPending, // API loading state
    } = useForgotViewModel();

    return (
        <View>
            {ForgetBuilder(control).map((item, index) => {
                if (item.type === 'text') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <View style={styles.np_btn_wrapper}>
                <Button
                    {...{
                        title: 'Submit',
                        onPress: handleSubmit(onSubmit),
                        loading: isPending,
                        disabled: isPending,
                    }}
                />
                <StatusButton
                    {...{
                        onPress: () => goBack(),
                        Color: colors.np_primary + '12',
                        textColor: colors.np_text + 'D9',
                        text: 'Go Back',
                    }}
                />
            </View>
        </View>
    );
};

export default ForgotForm;

const styles = StyleSheet.create({
    np_btn_wrapper: {
        marginTop: ms(-10),
    },
});