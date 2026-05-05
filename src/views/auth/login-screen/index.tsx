/**React Imports */
import { View, ScrollView, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { LoginScreenStyles as styles } from './styles';
import LoginForm from './LoginForm';

/** Liabary*/
import { useForm } from 'react-hook-form';

/**Components */
import Button from '../../../components/button/Button';

/*Main export*/
const LoginScreen: React.FC = () => {
    const { control } = useForm<any>();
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
                        <Text style={styles.np_title}>
                            Login to your account
                        </Text>
                        <LoginForm
                            {...{
                                control,
                            }}
                        />
                        <Button
                            {...{
                                title: 'Login',
                                onPress: () => console.log('Login'),
                                loading: false,
                                disabled: false,
                            }}
                        />
                        <View style={styles.np_footer_container}>
                            <Text style={styles.np_text}>
                                Don’t Have An Account?
                            </Text>
                            <TouchableOpacity>
                                <Text style={styles.np_link}>
                                    Create Account
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

export default LoginScreen;
