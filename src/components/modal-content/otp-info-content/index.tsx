import { View, Text } from 'react-native';
import React from 'react';
import { OtpInfoContainerStyles as styles } from './styles';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import { useAuthScreen } from '../../../store/auth/auth.selector';

interface OtpInfoContainerProps {
    children: React.ReactNode;
    isOtpLoading?: boolean;
    otpTitle: string | null;
    loaderText?: string;
    isVerifySuccess?: boolean;
    successMessage?: string;
}

const OtpInfoContent: React.FC<OtpInfoContainerProps> = ({
    children,
    isOtpLoading,
    otpTitle,
    loaderText,
    isVerifySuccess,
    successMessage,
}) => {
    const { formData } = useAuthScreen();
    return (
        <View style={styles.np_container}>
            {isOtpLoading ? (
                <View style={styles.np_loader_box}>
                    <View style={styles.np_anim_box}>
                        <AnimatedLottie
                            {...{
                                source: require('../../../assets/animation/verify.json'),
                            }}
                        />
                    </View>
                    <Text style={[styles.np_text, styles.np_loader_text]}>
                        {loaderText}
                    </Text>
                </View>
            ) : isVerifySuccess ? (
                <>
                    {formData?.aadhaar_number?.statusCode === 400 ? (
                        <Text style={[styles.np_text, styles.np_loader_text]}>
                            {successMessage}
                        </Text>
                    ) : (
                        <View style={styles.np_loader_box}>
                            <View style={styles.np_anim_box}>
                                <AnimatedLottie
                                    {...{
                                        source: require('../../../assets/animation/verifyed.json'),
                                    }}
                                />
                            </View>
                            <Text
                                style={[styles.np_text, styles.np_loader_text]}
                            >
                                {successMessage}
                            </Text>
                        </View>
                    )}
                </>
            ) : (
                <>
                    <Text style={styles.np_text}>{otpTitle}</Text>
                    <View>{children}</View>
                </>
            )}
        </View>
    );
};

export default OtpInfoContent;
