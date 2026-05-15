/**React Imports */
import { View } from 'react-native';
import React, { useCallback } from 'react';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';

/*Local Import*/
import { ForgotStyles as styles } from './styles';
import { ForgetFormValues, ForgotPayload } from '../types/AuthFormTypes';
import { ForgetBuilder, ForgotSchema } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';

/**Components */
import Button from '../../../components/button/Button';
import { useForgetPasswordQuery } from '../../../services/auth/auth.query';
import { useToast } from '../../../context/toast-context/ToastContext';
import { handleApiError } from '../../../utils/handleApiError';

/*Main export*/
const ForgotForm: React.FC = () => {
    const { control, handleSubmit, watch } = useForm<ForgetFormValues>({
        resolver: yupResolver(ForgotSchema),
        mode: 'onChange',
    });

    const { mutate, isPending } = useForgetPasswordQuery();
    const { showToast } = useToast();

    const Navigation = useNavigation<any>();
    const phoneNumber = watch('userId');

    const onScreenNavigation = useCallback(() => {
        Navigation.navigate('SetNewPasswordScreen', {
            phoneNumber,
        });
    }, [Navigation, phoneNumber]);

    const OnSubmit = (data: ForgetFormValues) => {
        const payload: ForgotPayload = {
            usernameOrMobile: data.userId,
        };

        mutate(payload, {
            onSuccess: (res) => {
                console.log('response_object', res);
                showToast('success', 'OTP sent successfully');
                onScreenNavigation();
            },
            onError: (error) => {
                handleApiError(error, showToast);
            },
        });
    };

    // useEffect(() => {
    //     setValue('userId', '7750096574');
    // }, [setValue, phoneNumber]);

    return (
        <View style={styles.np_form_content}>
            {ForgetBuilder(control).map((item, index) => {
                if (item.type === 'text') {
                    return <InputForm key={index} {...item} />;
                }
            })}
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

export default ForgotForm;
