/**React Imports */
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

/*Local Import*/
import { OtpBuilder } from '../../shared/builder/otp.builder';
import { OtpScreenProps } from '../model/otp.model';
import useOtpViewModel from '../viewmodel/useOtpViewModel';

/**Components */
import Button from '@comp/button';
import InfoBanner from '@comp/info-banner';
import { InputForm } from '@formFields';
import AnimatedLottie from '@comp/animated-lottie';

/**Styles */
import { OtpScreenStyles as styles } from './styles';

/**Main export*/
const OtpScreen: React.FC<OtpScreenProps> = ({
    isFourcedPassword,
    isForgotPassword,
    isOtpLoading,
    receivedOtp,
    externalSmsConsent,
}) => {
    /**OTP ViewModel*/
    const {
        control, // react hook form control
        timer, // otp resend timer
        isResendDisabled, // resend button state
        handleSubmit, // form submit handler
        onSubmit, // otp submit function
        handleResendOtp, // resend otp handler
        isPending,
        isResendPending,
    } = useOtpViewModel({
        receivedOtp,
        externalSmsConsent,
        isForgotPassword,
    });

    return (
        <View style={styles.np_container}>
            {isOtpLoading ? (
                <View style={styles.np_loader_box}>
                    <View style={styles.np_corner_accent_top} />
                    <View style={styles.np_corner_accent_bottom} />
                    <View style={styles.np_anim_stage}>
                        <View style={styles.np_anim_box}>
                            <AnimatedLottie
                                source={require('../../../../assets/animations/verify.json')}
                            />
                        </View>
                    </View>
                    <Text style={styles.np_loader_title}>
                        OTP is on the way
                    </Text>
                    <Text style={styles.np_loader_text}>
                        Your OTP is on its way. It usually arrives within 30
                        seconds.
                    </Text>
                </View>
            ) : (
                <>
                    <Text style={styles.np_text}>
                        We’ve sent a verification code to your registered mobile
                        number. Please enter the OTP below to continue.
                    </Text>
                    {OtpBuilder(control, 'phone').map((item, index) => {
                        if (item.type === 'text') {
                            return <InputForm key={index} {...item} />;
                        }
                    })}
                    {isFourcedPassword ? (
                        <InfoBanner info="This OTP is valid for one-time verification only. If you enter an incorrect OTP, please log in again using your new password." />
                    ) : (
                        <View style={styles.np_resend_box}>
                            <Text style={styles.np_resend_text}>
                                Didn't receive OTP?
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
                    )}
                    <Button
                        {...{
                            title: 'Verify OTP',
                            onPress: handleSubmit(onSubmit),
                            loading: isPending,
                            disabled: isOtpLoading || isPending,
                        }}
                    />
                </>
            )}
        </View>
    );
};

export default OtpScreen;
