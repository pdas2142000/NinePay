/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { OtpScreenStyles as styles } from './styles';
import { OtpBuilder } from '../../../components/forms/core';
import { OtpScreenProps } from '@models/auth-models/otp.model';

/**Components */
import { InputForm } from '../../../components/forms/fields';
import Button from '@comp/button/Button';
import useOtpViewModel from '@viewmodels/auth-viewmodels/useOtpViewModel';

/**Main export*/
const OtpScreen: React.FC<OtpScreenProps> = ({
    isFourcedPassword,
    isForgotPassword,
    isOtpLoading,
}) => {
    /**
     * OTP ViewModel
     */
    const {
        control, // react hook form control
        timer, // otp resend timer
        maskedNumber, // masked mobile number
        isResendDisabled, // resend button state
        handleSubmit, // form submit handler
        onSubmit, // otp submit function
        handleResendOtp, // resend otp handler
        isPending,
        isResendPending,
    } = useOtpViewModel({
        isForgotPassword,
    });

    return (
        <View style={styles.np_container}>
            {isOtpLoading ? (
                <Text style={styles.np_text}>Please wait, sending OTP...</Text>
            ) : (
                <Text style={styles.np_text}>
                    We’ve sent a verification code to your registered mobile
                    number ending in {maskedNumber}. Please enter the OTP below
                    to continue.
                </Text>
            )}
            {OtpBuilder(control).map((item, index) => {
                if (item.type === 'text') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            {!isOtpLoading &&
                (isFourcedPassword ? (
                    <View style={styles.np_info_footer_box}>
                        <View style={styles.np_info_circle} />
                        <View style={styles.np_info_text_box}>
                            <Text style={styles.np_info_footer_text}>
                                This OTP is valid for one-time verification
                                only. If you enter an incorrect OTP, please log
                                in again using your new password.
                            </Text>
                        </View>
                    </View>
                ) : (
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
                            >
                                <Text style={styles.np_resend_text_link}>
                                    {isResendPending
                                        ? 'Loading...'
                                        : 'Resend OTP'}
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                ))}
            <Button
                {...{
                    title: 'Verify OTP',
                    onPress: handleSubmit(onSubmit),
                    loading: isPending,
                    disabled: isOtpLoading || isPending,
                }}
            />
        </View>
    );
};

export default OtpScreen;
