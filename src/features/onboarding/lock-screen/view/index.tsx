/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useEffect, useRef } from 'react';

/**Liabary */
import LinearGradient from 'react-native-linear-gradient';

/**Local Import*/
import { LockScreenStyles as styles } from './styles';
import { colors, IconProps, ms } from '../../../../theme';

/**Icons */
import ShiledIcon from '@svgs/shield-check.svg';
import UnlockIcon from '@svgs/unlock.svg';

/**Components */
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import { useBiometric } from '@store/biometric/biometric.selector';
import Spinner from '@comp/spinner/Spinner';

/**Main Export */
const LockScreen: React.FC = () => {
    const { authenticate, isAuthenticating } = useBiometric();

    const hasPrompted = useRef(false);

    useEffect(() => {
        if (!hasPrompted.current) {
            hasPrompted.current = true;

            const timer = setTimeout(() => {
                authenticate();
            }, 300); // Small delay for smooth screen rendering

            return () => clearTimeout(timer);
        }
    }, [authenticate]);

    return (
        <View style={styles.np_container}>
            <LinearGradient
                colors={['#2F3790', '#41489A', '#2A3285']}
                locations={[0, 0.5, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.np_content}
            >
                <View style={styles.np_content_container}>
                    <View style={styles.np_anim_box}>
                        <AnimatedLottie
                            {...{
                                source: require('../../../../assets/animation/fingerprint.json'),
                            }}
                        />
                    </View>
                    <View style={styles.np_text_box}>
                        <Text style={styles.np_title}>NinePay Locked</Text>
                        <Text style={styles.np_description}>
                            Use your fingerprint or device PIN to continue
                        </Text>
                    </View>
                    <View style={styles.np_unlock_container}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.np_unlock_box}
                            onPress={authenticate}
                        >
                            {isAuthenticating ? (
                                <Spinner size={ms(22)} />
                            ) : (
                                <>
                                    <UnlockIcon
                                        {...IconProps(18)}
                                        fill={colors.np_primary_dark}
                                    />
                                    <Text style={styles.np_unlock}>Unlock</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.np_text_container}>
                    <ShiledIcon {...IconProps(16)} fill={colors.np_white} />
                    <Text style={styles.np_text}>Your data is protected</Text>
                </View>
            </LinearGradient>
        </View>
    );
};

export default LockScreen;
