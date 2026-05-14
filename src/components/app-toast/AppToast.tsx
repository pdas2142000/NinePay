/**React Imports */
import React, { useEffect, useRef } from 'react';
import { Animated, Modal, Text, TouchableOpacity, View } from 'react-native';

/*Local Import*/
import { useToast } from '../../context/toast-context/ToastContext';
import { AppToastStyles as styles } from './styles';
import { colors, IconProps } from '../../theme';

/*Icons*/
import SuccessIcon from '@svgs/toast_success.svg';
import ErrorIcon from '@svgs/error_cross.svg';
import InfoIcon from '@svgs/info.svg';
import CrossIcon from '@svgs/cross.svg';

/*Main export*/
const AppToast = () => {
    const { toast, hideToast } = useToast();

    const scaleAnim = useRef(new Animated.Value(0)).current;

    const opacityAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (toast.visible) {
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 6,
                    tension: 80,
                    useNativeDriver: true,
                }),

                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(scaleAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),

                Animated.timing(opacityAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [toast.visible, scaleAnim, opacityAnim]);

    const getToastIcon = () => {
        switch (toast.type) {
            case 'success':
                return <SuccessIcon {...IconProps(15)} fill="#22C55E" />;

            case 'error':
                return <ErrorIcon {...IconProps(15)} fill="#EF4444" />;

            case 'info':
                return <InfoIcon {...IconProps(15)} fill="#3B82F6" />;

            default:
                return <SuccessIcon {...IconProps(15)} fill="#22C55E" />;
        }
    };

    const getToastTextColor = () => {
        switch (toast.type) {
            case 'success':
                return '#22C55E';

            case 'error':
                return '#EF4444';

            case 'info':
                return '#3B82F6';

            default:
                return colors.np_white;
        }
    };

    return (
        <Modal
            visible={toast.visible}
            transparent
            statusBarTranslucent
            animationType="none"
        >
            <View pointerEvents="box-none" style={styles.np_toast_container}>
                <Animated.View
                    style={[
                        styles.np_toast_box,
                        {
                            opacity: opacityAnim,
                            transform: [{ scale: scaleAnim }],
                        },
                    ]}
                >
                    <View style={styles.np_toast_content}>
                        {getToastIcon()}
                        <Text
                            style={[
                                styles.np_text,
                                { color: getToastTextColor() },
                            ]}
                        >
                            {toast.message}
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.np_toast_close}
                        onPress={hideToast}
                        activeOpacity={0.8}
                    >
                        <CrossIcon {...IconProps(20)} fill={colors.np_white} />
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </Modal>
    );
};

export default AppToast;
