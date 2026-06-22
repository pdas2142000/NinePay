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

/*Local Import*/
import { AuthLayoutStyles as styles } from './styles';
import {
    goBack,
    navigate,
    RootStackParamList,
} from '../../../navigation/navigationService';

/** Icons */
import LeftIcon from '@svgs/left.svg';
import { colors, IconProps } from '../../../theme';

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
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.np_content}>
                    <View style={{ flexGrow: 1 }}>
                        <View style={styles.np_image_box}>
                            <Image
                                source={require('@images/Logo.png')}
                                style={styles.np_image}
                            />
                        </View>

                        <View style={styles.np_title_container}>
                            <Text style={styles.np_title}>{title}</Text>
                            <Text style={styles.np_sub_text}>{subText}</Text>
                        </View>
                        <View style={styles.np_form_wrapper}>
                            <>
                                {children}

                                {isGoback && (
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        onPress={() => goBack()}
                                        style={styles.np_goback_container}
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
        </KeyboardAvoidingView>
    );
};

export default AuthLayout;
