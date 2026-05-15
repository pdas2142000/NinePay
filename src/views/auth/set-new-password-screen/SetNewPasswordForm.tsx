/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';

/*Local Import*/
import { SetNewPasswordFormStyles as styles } from './styles';
import { SetNewPasswordBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';
import { SetNewPassword, SetNewPasswordPayload } from '../types/AuthFormTypes';
import { SetNewPasswordSchema } from '../../../components/forms/core/form-schemas/setNewPasswordSchema';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';

/**Components */
import Button from '../../../components/button/Button';
import { useSetNewPasswordQuery } from '../../../services/auth/auth.query';
import { handleApiError } from '../../../utils/handleApiError';
import { useToast } from '../../../context/toast-context/ToastContext';

interface SetNewPasswordFormProps {
    phoneNumber: string;
}

/**Main Export */
const SetNewPasswordForm: React.FC<SetNewPasswordFormProps> = ({
    phoneNumber,
}) => {
    const [timer, setTimer] = useState<number>(60);
    const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

    const { control, handleSubmit, getValues } = useForm<SetNewPassword>({
        resolver: yupResolver(SetNewPasswordSchema),
        mode: 'onChange',
    });

    const Navigation = useNavigation<any>();
    const { mutate, isPending } = useSetNewPasswordQuery();
    const { showToast } = useToast();

    const onNavigationScreen = useCallback(
        (title?: string, subtext?: string) => {
            Navigation.replace('ThankYouScreen', {
                title: title,
                subtext: subtext,
            });
        },
        [Navigation],
    );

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
        console.log('Resend OTP');
        const values = getValues();

        const payload: SetNewPasswordPayload = {
            newPassword: values.password || '',
            otp: values.otp || '',
            usernameOrMobile: phoneNumber,
        };

        console.log('object', payload);
        setTimer(60);
        setIsResendDisabled(true);
    };

    const OnSubmit = (data: SetNewPassword) => {
        const payload: SetNewPasswordPayload = {
            newPassword: data.password,
            otp: data.otp,
            usernameOrMobile: phoneNumber,
        };

        mutate(payload, {
            onSuccess: (res) => {
                console.log('response_object', res);
                onNavigationScreen(
                    'Password Changed',
                    'Your password has been updated successfully. Please log in again to continue.',
                );
            },
            onError: (error) => {
                handleApiError(error, showToast);
            },
        });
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
                    title: 'Submit',
                    onPress: handleSubmit(OnSubmit),
                    loading: isPending,
                    disabled: isPending,
                }}
            />
        </View>
    );
};

export default SetNewPasswordForm;
