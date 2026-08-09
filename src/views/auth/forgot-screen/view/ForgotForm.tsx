/**React Imports */
import React from 'react';
import { StyleSheet, View } from 'react-native';

/*Local Import*/
import { goBack } from '../../../../navigation/navigationService';
import useForgotViewModel from '../viewmodel/useForgotViewModel';

/**Components */
import StatusButton from '@comp/status-button/StatusButton';
import { InputForm } from '@formsField/index';
import Button from '@comp/button/Button';
import { ForgotBuilder } from '../builder/forgot.builder';

/** Styles */
import { colors, ms } from '../../../../theme';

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
            {ForgotBuilder(control).map((item, index) => {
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
