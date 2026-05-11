/**React Imports */
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React, { useCallback } from 'react';

/*Local Import*/
import { AuthLayoutStyles as styles } from './styles';

/** Liabary*/
import { useNavigation } from '@react-navigation/native';

/** Icons */
import LeftIcon from '@svgs/left.svg';
import { colors, IconProps } from '../../../theme';
import { ms } from 'react-native-size-matters';

/*Types*/
interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    subText: string;
    footerText?: string;
    footerLink?: string;
    isGoback?: boolean;
    screenName?: string;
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
    const Navigation = useNavigation<any>();

    const onNavigationScreen = useCallback(() => {
        Navigation.goBack();
    }, [Navigation]);

    return (
        <View style={styles.np_container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1 }}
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
                        <View style={{ flexGrow: 1 }}>
                            {children}
                            {isGoback && (
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={onNavigationScreen}
                                    style={styles.np_goback_container}
                                >
                                    <LeftIcon
                                        {...IconProps(ms(17))}
                                        fill={colors.np_black}
                                    />
                                    <Text style={styles.np_goback_link}>
                                        Go Back
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>

                        {!isGoback && (
                            <View style={styles.np_footer_container}>
                                <Text style={styles.np_text}>
                                    {footerText || ''}
                                </Text>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() =>
                                        Navigation.navigate(screenName)
                                    }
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
        </View>
    );
};

export default AuthLayout;
