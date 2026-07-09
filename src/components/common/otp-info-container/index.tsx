import { View, Text } from 'react-native';
import React from 'react';
import { OtpInfoContainerStyles as styles } from './styles';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';

interface OtpInfoContainerProps {
    children: React.ReactNode;
    isOtpLoading?: boolean;
    otpTitle: string | null;
    loaderText?: string;
    isVerifySuccess?: boolean;
    successMessage?: string;
}

const OtpInfoContainer: React.FC<OtpInfoContainerProps> = ({
    children,
    isOtpLoading,
    otpTitle,
    loaderText,
    isVerifySuccess,
    successMessage,
}) => {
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
                <View style={styles.np_loader_box}>
                    <View style={styles.np_anim_box}>
                        <AnimatedLottie
                            {...{
                                source: require('../../../assets/animation/varifyed.json'),
                            }}
                        />
                    </View>
                    <Text style={[styles.np_text, styles.np_loader_text]}>
                        {successMessage}
                    </Text>
                </View>
            ) : (
                <>
                    <Text style={styles.np_text}>{otpTitle}</Text>
                    <View>{children}</View>
                </>
            )}
        </View>
    );
};

export default OtpInfoContainer;
