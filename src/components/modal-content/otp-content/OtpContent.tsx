import { View, Text, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { OtpContentStyles as styles } from './styles';
import { OtpBuilder } from '../../forms/core';
import { useForm } from 'react-hook-form';
import { InputForm } from '../../forms/fields';
import Button from '../../button/Button';
import { yupResolver } from '@hookform/resolvers/yup';
import { OtpSchema } from '../../forms/core/form-schemas';
import { OtpFormValues } from '../../../views/auth/types/AuthFormTypes';
import { useNavigation } from '@react-navigation/native';

interface OtpContentProps {
    phoneNumber?: string;
    setOtpModal: React.Dispatch<React.SetStateAction<boolean>>;
    isFourcedPassword?: boolean;
}

const OtpContent: React.FC<OtpContentProps> = ({
    phoneNumber,
    setOtpModal,
    isFourcedPassword,
}) => {
    const { control, handleSubmit } = useForm<OtpFormValues>({
        resolver: yupResolver(OtpSchema),
        mode: 'onChange',
    });

    const [timer, setTimer] = useState<number>(30);
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

    const Navigation = useNavigation<any>();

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

    const OnSubmit = (data: any) => {
        console.log(data);
        Navigation.replace('LoginScreen');
        setOtpModal(false);
    };

    const maskedNumber = phoneNumber
        ? `${phoneNumber.slice(0, 2)}******${phoneNumber.slice(-2)}`
        : '';

    return (
        <View style={styles.np_container}>
            <Text style={styles.np_text}>
                We’ve sent a verification code to your registered mobile number
                ending in {maskedNumber}. Please enter the OTP below to
                continue.
            </Text>
            {OtpBuilder(control).map((item, index) => {
                if (item.type === 'text') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            {isFourcedPassword ? (
                <View style={styles.np_info_footer_box}>
                    <View style={styles.np_info_circle} />
                    <View style={styles.np_info_text_box}>
                        <Text style={styles.np_info_footer_text}>
                            This OTP is valid for one-time verification only. If
                            you enter an incorrect OTP, please log in again
                            using your new password.
                        </Text>
                    </View>
                </View>
            ) : (
                <View style={styles.np_resend_box}>
                    <Text style={styles.np_resend_text}>
                        Don't receive OTP?
                    </Text>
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
            )}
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
