/**React Imports */
import { View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';

/*Local Import*/
import { ms } from '../../../theme';
import { ChangePasswordBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';
import { ChangePasswordSchema } from '../../../components/forms/core/form-schemas/changePasswordSchema';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';

/**Components */
import Button from '../../../components/button/Button';
import { ChangePasswordFormValues } from '../types/AuthFormTypes';
import ActionModal from '../../../components/action-modal/ActionModal';
import OtpContent from '../../../components/modal-content/otp-content/OtpContent';

interface ChangePasswordFormProps {
    phoneNumber?: string;
    isForgetPassword?: boolean;
}

/*Main export*/
const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
    phoneNumber,
    isForgetPassword,
}) => {
    const [otpModal, setOtpModal] = useState<boolean>(false);

    const { control, handleSubmit, setValue } =
        useForm<ChangePasswordFormValues>({
            resolver: yupResolver(ChangePasswordSchema),
        });

    const Navigation = useNavigation<any>();

    const onNavigationScreen = useCallback(
        (title?: string, subtext?: string) => {
            Navigation.replace('ThankYouScreen', {
                title: title,
                subtext: subtext,
            });
        },
        [Navigation],
    );

    const OnSubmit = (data: ChangePasswordFormValues) => {
        console.log('object', data);
        if (isForgetPassword) {
            onNavigationScreen(
                'Password Changed',
                'Your password has been updated successfully. Please log in again to continue.',
            );
        } else {
            setOtpModal(true);
        }
    };

    const onModalClose = () => {
        setOtpModal(false);
    };

    useEffect(() => {
        setValue('password', 'Pdas@2000');
        setValue('confirm_password', 'Pdas@2000');
    }, [setValue]);

    return (
        <View style={{ marginTop: ms(40) }}>
            {ChangePasswordBuilder(control).map((item, index) => {
                if (item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <Button
                {...{
                    title: 'Submit',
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
                        isFourcedPassword: true,
                        setOtpModal,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default ChangePasswordForm;
