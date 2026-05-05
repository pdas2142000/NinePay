/**React Imports */
import { View, ScrollView, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { LoginScreenStyles as styles } from './styles';
import LoginForm from './LoginForm';
import { LoginFormValues } from '../types/AuthFormTypes';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Components */
import Button from '../../../components/button/Button';
import { LoginSchema } from '../../../components/forms/core/schemas';

/*Main export*/
const LoginScreen: React.FC = () => {
    const { control, handleSubmit } = useForm<LoginFormValues>({
        resolver: yupResolver(LoginSchema),
    });
    const OnSubmit = (data: LoginFormValues) => {
        console.log(data);
    };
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
                                onPress: handleSubmit(OnSubmit),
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
