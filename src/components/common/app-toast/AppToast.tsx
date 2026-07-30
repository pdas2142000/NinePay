/**React Imports */
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/*Local Import*/
import { useToast } from '../../../context/toast-context/ToastContext';
import { AppToastStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';

/*Icons*/
import SuccessIcon from '@svgs/toast_success.svg';
import ErrorIcon from '@svgs/error_cross.svg';
import InfoIcon from '@svgs/info.svg';
import CrossIcon from '@svgs/cross.svg';

/*Liabary*/
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withSpring,
    Easing,
} from 'react-native-reanimated';

/*Main export*/
const AppToast = () => {
    const { toast, hideToast } = useToast();

    /**
     * Reanimated Values
     */
    const scale = useSharedValue(0.8);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (toast.visible) {
            /**
             * Show Animation
             */
            scale.value = withSpring(1, {
                damping: 12,
                stiffness: 120,
            });

            opacity.value = withTiming(1, {
                duration: 250,
                easing: Easing.out(Easing.ease),
            });
        } else {
            /**
             * Hide Animation
             */
            scale.value = withTiming(0.8, {
                duration: 180,
            });

            opacity.value = withTiming(0, {
                duration: 180,
            });
        }
    }, [toast.visible, scale, opacity]);

    /**
     * Animated Style
     */
    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [{ scale: scale.value }],
        };
    });

    const getToastIcon = () => {
        switch (toast.type) {
            case 'success':
                return <SuccessIcon {...IconProps(16)} fill="#0d9a41" />;

            case 'error':
                return <ErrorIcon {...IconProps(16)} fill="#EF4444" />;

            case 'info':
                return <InfoIcon {...IconProps(16)} fill="#3B82F6" />;

            default:
                return <SuccessIcon {...IconProps(16)} fill="#0d9a41" />;
        }
    };

    const getToastTextColor = () => {
        switch (toast.type) {
            case 'success':
                return '#0d9a41';

            case 'error':
                return '#EF4444';

            case 'info':
                return '#3B82F6';

            default:
                return colors.np_white;
        }
    };

    const getToastBackgroundColor = () => {
        switch (toast.type) {
            case 'success':
                return '#e0fcde';

            case 'error':
                return '#fcdede';

            case 'info':
                return '#deedfc';

            default:
                return colors.np_black;
        }
    };

   const getToastBorderColor = () => {
        switch (toast.type) {
            case 'success':
                return '#0d9a41' + '26';

            case 'error':
                return '#EF4444' + '26';

            case 'info':
                return '#3B82F6' + '26';

            default:
                return colors.np_black;
        }
    };

    return (
        // <Modal
        //     transparent
        //     visible={toast.visible}
        //     animationType="fade"
        //     statusBarTranslucent
        // >
        // </Modal>
        <View pointerEvents="box-none" style={styles.np_toast_container}>
            <Animated.View style={[styles.np_toast_box, animatedStyle, { backgroundColor: getToastBackgroundColor() },
                {borderColor: getToastBorderColor() },{borderWidth: 1}
            ]}>
                <View style={styles.np_toast_content}>
                    {getToastIcon()}
                    <Text
                        style={[styles.np_text, { color: getToastTextColor() }]}
                    >
                        {toast.message}
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.np_toast_close}
                    onPress={hideToast}
                    activeOpacity={0.8}
                >
                    <CrossIcon {...IconProps(20)} fill={getToastTextColor()} />
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
};

export default AppToast;