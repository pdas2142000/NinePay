/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';

/*Local Import*/
import { LoginScreenStyles as styles } from './styles';
import { InputForm } from '../../../components/forms/fields';
import { LoginBuilder, LoginSchema } from '../../../components/forms/core';
import { LoginFormValues } from '../types/AuthFormTypes';
import { colors, IconProps, ms } from '../../../theme';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { yupResolver } from '@hookform/resolvers/yup';

/** Icons */
import CheckIcon from '@svgs/check.svg';

/**Components */
import Button from '../../../components/button/Button';
import ActionModal from '../../../components/action-modal/ActionModal';
import OtpContent from '../../../components/modal-content/otp-content/OtpContent';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'REMEMBER_LOGIN';

/*Main export*/
const LoginForm: React.FC = () => {
    const [remember, setRemember] = useState<boolean>(false);
    const [otpModal, setOtpModal] = useState<boolean>(false);

    const Navigation = useNavigation<any>();

    const { control, handleSubmit, watch, setValue } = useForm<LoginFormValues>(
        {
            resolver: yupResolver(LoginSchema),
            mode: 'onChange',
        },
    );

    const isFourcedPassword = false;
    const phoneNumber = watch('userId');

    const onModalClose = () => {
        setOtpModal(false);
    };

    const onScreenNavigation = useCallback(() => {
        Navigation.navigate('ChangePasswordScreen', {
            phoneNumber: phoneNumber,
            isFourcedPassword,
        });
    }, [Navigation, phoneNumber, isFourcedPassword]);

    // Load saved login data
    useEffect(() => {
        const loadRememberedData = async () => {
            try {
                const savedData = await AsyncStorage.getItem(STORAGE_KEY);

                if (savedData) {
                    const parsedData = JSON.parse(savedData);

                    setRemember(true);

                    setValue('userId', parsedData.userId || '');
                    setValue('password', parsedData.password || '');
                }
            } catch (error) {
                console.log('Error loading remembered login:', error);
            }
        };

        loadRememberedData();
    }, [setValue]);

    const OnSubmit = async (data: LoginFormValues) => {
        try {
            // Save login if remember me checked
            if (remember) {
                await AsyncStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify({
                        userId: data.userId,
                        password: data.password,
                    }),
                );
            } else {
                // Remove saved login if unchecked
                await AsyncStorage.removeItem(STORAGE_KEY);
            }

            console.log(data);

            if (isFourcedPassword) {
                onScreenNavigation();
            } else {
                setOtpModal(true);
            }
        } catch (error) {
            console.log('Remember me error:', error);
        }
    };

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('ForgotScreen');
    }, [Navigation]);

    // useEffect(() => {
    //     setValue('userId', '7207055501');
    //     setValue('password', 'Pdas2100@');
    // }, [setValue]);

    return (
        <View style={styles.np_form_content}>
            {LoginBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <View style={styles.np_row}>
                <TouchableOpacity
                    style={styles.np_remember_container}
                    onPress={() => setRemember(!remember)}
                    activeOpacity={0.8}
                >
                    <View
                        style={[
                            styles.np_checkbox,
                            {
                                borderColor: remember
                                    ? colors.np_primary
                                    : colors.np_gray,
                            },
                        ]}
                    >
                        {remember && (
                            <CheckIcon
                                {...IconProps(ms(12))}
                                fill={colors.np_primary}
                            />
                        )}
                    </View>
                    <Text style={styles.np_remember_text}>Remember me</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onNavigationScreen}>
                    <Text style={styles.np_forgot_text}>Forgot password?</Text>
                </TouchableOpacity>
            </View>
            <Button
                {...{
                    title: 'Login',
                    onPress: handleSubmit(OnSubmit),
                    loading: false,
                    disabled: false,
                }}
            />
            <ActionModal
                {...{
                    isModalVisible: otpModal,
                    setIsModalVisible: setOtpModal,
                    header: 'Varifay OTP',
                    onCloseModal: onModalClose,
                    isModalCenter: false,
                }}
            >
                <OtpContent
                    {...{
                        phoneNumber,
                        isFourcedPassword,
                        setOtpModal,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default LoginForm;
