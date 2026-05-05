/**React Imports */
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { AuthLayoutStyles as styles } from './styles';

/*Types*/
interface AuthLayoutProps {
    children: React.ReactNode;
    title?: string;
    subText?: string;
    footerText?: string;
    footerLink?: string;
}

/*Main export*/
const AuthLayout: React.FC<AuthLayoutProps> = ({
    children,
    title,
    subText,
}) => {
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
                        {children}
                        <View style={styles.np_footer_container}>
                            <Text style={styles.np_text}>New to NinePay?</Text>
                            <TouchableOpacity>
                                <Text style={styles.np_link}>Join Us</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

export default AuthLayout;
