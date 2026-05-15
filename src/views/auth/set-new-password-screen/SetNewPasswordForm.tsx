import { Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SetNewPasswordFormStyles as styles } from './styles';
import { SetNewPasswordBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';
import { SetNewPassword } from '../types/AuthFormTypes';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { SetNewPasswordSchema } from '../../../components/forms/core/form-schemas/setNewPasswordSchema';
import Button from '../../../components/button/Button';

const SetNewPasswordForm: React.FC = () => {
    const [timer, setTimer] = useState<number>(30);
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

    const { control, handleSubmit } = useForm<SetNewPassword>({
        resolver: yupResolver(SetNewPasswordSchema),
        mode: 'onChange',
    });

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;

        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else {
            setIsResendDisabled(false);
        }

        return () => clearInterval(interval);
    }, [timer]);

    const handleResendOtp = () => {
        // Resend OTP API call here
        console.log('Resend OTP');

        // Reset timer
        setTimer(30);
        setIsResendDisabled(true);
    };

    const OnSubmit = (data: SetNewPassword) => {
        console.log(data);
    };

    return (
        <View style={styles.np_container}>
            {SetNewPasswordBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <View style={styles.np_resend_box}>
                <Text style={styles.np_resend_text}>Don't receive OTP?</Text>
                {isResendDisabled ? (
                    <Text style={styles.np_resend_text_link}>
                        Resend in {timer}s
                    </Text>
                ) : (
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={handleResendOtp}
                    >
                        <Text style={styles.np_resend_text_link}>
                            Resend OTP
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
            <Button
                {...{
                    title: 'Varify OTP',
                    onPress: handleSubmit(OnSubmit),
                    loading: false,
                    disabled: false,
                }}
            />
        </View>
    );
};

export default SetNewPasswordForm;
