/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { OtpScreenStyles as styles } from './styles';
import { OtpBuilder } from '../../../components/forms/core';
import { OtpScreenProps } from '../../../models/auth-models/otp.model';

/**Components */
import { InputForm } from '../../../components/forms/fields';
import Button from '../../../components/button/Button';
import useOtpViewModel from '../../../viewmodels/auth-viewmodels/useOtpViewModel';
import AnimateView from '../../../components/animate-view/AnimateView';

/**Main export*/
const OtpScreen: React.FC<OtpScreenProps> = ({
    phoneNumber,
    setOtpModal,
    isFourcedPassword,
    loginData,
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
        phoneNumber,
        setOtpModal,
        loginData,
    });

    return (
        <View style={styles.np_container}>
            <AnimateView delay={100}>
                <Text style={styles.np_text}>
                    We’ve sent a verification code to your registered mobile
                    number ending in {maskedNumber}. Please enter the OTP below
                    to continue.
                </Text>
            </AnimateView>
            <AnimateView delay={250}>
                {OtpBuilder(control).map((item, index) => {
                    if (item.type === 'text') {
                        return <InputForm key={index} {...item} />;
                    }
                })}
            </AnimateView>
            {isFourcedPassword ? (
                <AnimateView delay={400} initialScale={0.95}>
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
                </AnimateView>
            ) : (
                <AnimateView delay={400}>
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
                </AnimateView>
            )}
            <AnimateView delay={550} initialScale={0.9}>
                <Button
                    {...{
                        title: 'Verify OTP',
                        onPress: handleSubmit(onSubmit),
                        loading: isPending,
                        disabled: isPending,
                    }}
                />
            </AnimateView>
        </View>
    );
};

export default OtpScreen;
