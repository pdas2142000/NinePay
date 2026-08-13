/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/*Local Import*/
import { InputForm } from '@formFields';
import { goBack } from '@navigation/navigationService';
import { SetNewPasswordBuilder } from '../builder/set-new-password.builder';
import useSetNewPasswordViewModel from '../viewmodel/useSetNewPasswordViewModel';
import { SetNewPasswordFormProps } from '../model/setNewPassword.model';

/**Components */
import Button from '@comp/button';
import StatusButton from '@comp/status-button';
import NoticeCard from '@comp/notice-card';
import ShieldIcon from '@svgs/shield-check.svg';

/**Styles */
import { colors, IconProps } from '@theme';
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
        <View style={styles.np_content}>
            <NoticeCard
                title="Secure password reset"
                description="Enter the verification code and choose a strong new password."
                icon={
                    <ShieldIcon {...IconProps(17)} fill={colors.np_primary} />
                }
            />
            <View style={styles.np_form_card}>
                {SetNewPasswordBuilder(control).map((item, index) => {
                    if (item.type === 'text' || item.type === 'password') {
                        return <InputForm key={index} {...item} />;
                    }
                })}
                <View style={styles.np_resend_box}>
                    <Text style={styles.np_resend_text}>
                        Don't receive OTP?
                    </Text>
                    {isResendDisabled ? (
                        <Text style={styles.np_resend_text_link}>
                            Resend in {timer}s
                        </Text>
                    ) : (
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={handleResendOtp}
                            accessibilityRole="button"
                            accessibilityLabel="Resend OTP"
                        >
                            <Text style={styles.np_resend_text_link}>
                                Resend OTP
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
                <View style={styles.np_button_box}>
                    <Button
                        {...{
                            title: 'Submit',
                            onPress: handleSubmit(onSubmit),
                            loading: isPending,
                            disabled: isPending,
                            topMargin: 8,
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
        </View>
    );
};

export default SetNewPasswordForm;
