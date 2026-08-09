/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/*Local Import*/
import { InputForm } from '@formsField/index';
import { goBack } from '../../../../navigation/navigationService';
import { SetNewPasswordBuilder } from '../builder/set-new-password.builder';
import useSetNewPasswordViewModel from '../viewmodel/useSetNewPasswordViewModel';
import { SetNewPasswordFormProps } from '../model/setNewPassword.model';

/**Components */
import Button from '@comp/button/Button';
import StatusButton from '@comp/status-button/StatusButton';

/**Styles */
import { colors, ms } from '../../../../theme';
import { SetNewPasswordFormStyles as styles } from './styles';

/**Main Export */
const SetNewPasswordForm: React.FC<SetNewPasswordFormProps> = ({
    phoneNumber,
}) => {
    const {
        control, // react-hook-form control
        handleSubmit, // form submit handler
        onSubmit, // submit new password function
        timer, // resend OTP countdown timer
        isResendDisabled, // disable resend button state
        handleResendOtp, // resend OTP handler
        isPending, // API loading state
    } = useSetNewPasswordViewModel({
        phoneNumber,
    });

    return (
        <View>
            {SetNewPasswordBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <View style={styles.np_resend_box}>
                <Text style={styles.np_resend_text}>Don't receive OTP?</Text>
                {isResendDisabled ? (
                    <Text style={styles.np_resend_text_link}>
                        Resend in {timer}s
                    </Text>
                ) : (
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={handleResendOtp}
                    >
                        <Text style={styles.np_resend_text_link}>
                            Resend OTP
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
            <View style={{ marginTop: ms(-5) }}>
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

export default SetNewPasswordForm;
