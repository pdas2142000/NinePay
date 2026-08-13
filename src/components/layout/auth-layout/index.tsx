/**React Imports */
import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

/*Local Import*/
import { AuthLayoutStyles as styles } from './styles';
import {
    goBack,
    navigate,
    RootStackParamList,
} from '@navigation/navigationService';

/** Icons */
import LeftIcon from '@svgs/left.svg';
import { colors, IconProps } from '@theme';

/*Types*/
interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    subText: string;
    footerText?: string;
    footerLink?: string;
    isGoback?: boolean;
    screenName?: keyof RootStackParamList;
}

/*Main export*/
const AuthLayout: React.FC<AuthLayoutProps> = ({
    children,
    title,
    subText,
    footerText,
    footerLink,
    isGoback,
    screenName,
}) => {
    return (
        <KeyboardAvoidingView
            style={styles.np_container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.np_circle_top} pointerEvents="none" />
            <View style={styles.np_circle_bottom} pointerEvents="none" />
            <SafeAreaView style={styles.np_safe_area} edges={['top', 'bottom']}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.np_scroll_content}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.np_content}>
                        <View style={styles.np_main_content}>
                            <View style={styles.np_image_box}>
                                <Image
                                    source={require('@images/logo.png')}
                                    style={styles.np_image}
                                />
                            </View>

                            <View style={styles.np_title_container}>
                                <Text style={styles.np_title}>{title}</Text>
                                <Text
                                    style={styles.np_sub_text}
                                    numberOfLines={2}
                                    adjustsFontSizeToFit
                                    minimumFontScale={0.8}
                                >
                                    {subText}
                                </Text>
                            </View>
                            <View style={styles.np_form_wrapper}>
                                <>
                                    {children}

                                    {isGoback && (
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            onPress={() => goBack()}
                                            style={styles.np_goback_container}
                                            accessibilityRole="button"
                                            accessibilityLabel="Go back"
                                        >
                                            <LeftIcon
                                                {...IconProps(17)}
                                                fill={colors.np_text}
                                            />

                                            <Text style={styles.np_goback_link}>
                                                Go Back
                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                </>
                            </View>

                            {!isGoback && (
                                <View style={styles.np_footer_container}>
                                    <Text style={styles.np_text}>
                                        {footerText || ''}
                                    </Text>
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        disabled={!screenName}
                                        accessibilityRole="button"
                                        accessibilityLabel={footerLink}
                                        onPress={() => {
                                            if (screenName) {
                                                navigate(screenName);
                                            }
                                        }}
                                    >
                                        <Text style={styles.np_link}>
                                            {footerLink || ''}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
};

export default AuthLayout;
