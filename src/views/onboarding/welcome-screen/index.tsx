/**React Imports */
import {
    View,
    Image,
    Text,
    TouchableOpacity,
    ScrollView,
    Animated,
    Easing,
    Button,
} from 'react-native';
import React, { useCallback, useEffect, useRef } from 'react';

/*Local Import*/
import { WelcomeScreenStyles as styles } from './styles';
import { colors, IconProps, ms } from '../../../theme';

/** Liabary*/
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

/*Icons*/
import RightIcon from '@svgs/right.svg';
import { useToast } from '../../../context/toast-context/ToastContext';

/*Main export*/
const WelcomeScreen: React.FC = () => {
    const Navigation = useNavigation<any>();
    const translateX = useRef(new Animated.Value(0)).current;

    const { showToast } = useToast();

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(translateX, {
                    toValue: 4,
                    duration: 600,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(translateX, {
                    toValue: -1,
                    duration: 600,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ]),
        ).start();
    });

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('LoginScreen');
    }, [Navigation]);

    const openToast = () => {
        showToast('success', 'Profile Updated Successfully');
    };

    return (
        <View style={styles.np_container}>
            <LinearGradient
                colors={['#2F3790', '#41489A', '#2A3285']}
                locations={[0, 0.5, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.np_content}
            >
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.np_image_box}>
                        <Image
                            source={require('@images/stater_screen.png')}
                            style={styles.np_image}
                        />
                    </View>
                    <View style={styles.np_stater_text_container}>
                        <Text style={styles.np_stater_header}>
                            Welcome To NinePay!
                        </Text>
                        <Text style={styles.np_stater_text}>
                            India’s PIN-based fintech super app enabling
                            partners to earn stable, scalable B2B income easily.
                        </Text>
                        <TouchableOpacity
                            activeOpacity={0.6}
                            style={styles.np_btn}
                            onPress={onNavigationScreen}
                        >
                            <Text style={styles.np_btn_text}>Get Started</Text>
                            <View style={styles.np_btn_icon}>
                                <Animated.View
                                    style={{ transform: [{ translateX }] }}
                                >
                                    <RightIcon
                                        {...IconProps(ms(22))}
                                        fill={colors.np_white}
                                    />
                                </Animated.View>
                            </View>
                        </TouchableOpacity>
                        <Button title="Show Toast" onPress={openToast} />
                    </View>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

export default WelcomeScreen;
