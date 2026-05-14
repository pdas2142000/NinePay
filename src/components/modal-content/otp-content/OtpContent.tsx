import { View, Text, TouchableOpacity } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { OtpContentStyles as styles } from './styles';
import { OtpBuilder } from '../../forms/core';
import { useForm } from 'react-hook-form';
import { InputForm } from '../../forms/fields';
import Button from '../../button/Button';
import { yupResolver } from '@hookform/resolvers/yup';
import { OtpSchema } from '../../forms/core/form-schemas';
import { useNavigation } from '@react-navigation/native';
import { OtpFormValues } from '../../../views/auth/types/AuthFormTypes';

interface OtpContentProps {
    phoneNumber?: string;
    isForgetPassword?: boolean;
    setOtpModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const OtpContent: React.FC<OtpContentProps> = ({
    phoneNumber,
    isForgetPassword,
    setOtpModal,
}) => {
    const lastFourDigits = phoneNumber?.slice(-4);

    const { control, handleSubmit } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
    });

    const Navigation = useNavigation<any>();

    const [timer, setTimer] = useState<number>(30);
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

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

    const onNavigationScreen = useCallback(() => {
        if (isForgetPassword) {
            Navigation.navigate('ChangePasswordScreen', { phoneNumber, isForgetPassword });
        } else {
            Navigation.replace('ThankYouScreen');
        }
    }, [Navigation, isForgetPassword, phoneNumber]);

    const handleResendOtp = () => {
        // Resend OTP API call here
        console.log('Resend OTP');

        // Reset timer
        setTimer(30);
        setIsResendDisabled(true);
    };

    const OnSubmit = (data: any) => {
        console.log(data);
        if (isForgetPassword) {
            setOtpModal(false);
            onNavigationScreen();
        } else {
            setOtpModal(false);
        }
    };

    return (
        <View style={styles.np_container}>
            <Text style={styles.np_text}>
                We’ve sent a verification code to your registered mobile number
                ending in {lastFourDigits}. Please enter the OTP below to
                continue.
            </Text>
            {OtpBuilder(control).map((item, index) => {
                if (item.type === 'text') {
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

export default OtpContent;
