/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { SetNewPasswordFormStyles as styles } from './styles';
import { SetNewPasswordBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';
import useSetNewPasswordViewModel from '../../../viewmodels/auth-viewmodels/useSetNewPasswordViewModel';
import { colors, ms } from '../../../theme';
import { goBack } from '../../../navigation/navigationService';

/**Types*/
import { SetNewPasswordFormProps } from '../../../models/auth-models/setNewPassword.model';

/**Components */
import Button from '../../../components/common/button/Button';
import StatusButton from '@comp/status-button/StatusButton';

/**Main Export */
const SetNewPasswordForm: React.FC<SetNewPasswordFormProps> = ({
    phoneNumber,
}) => {
    /**
     * Screen business logic from SetNewPasswordViewModel
     */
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
