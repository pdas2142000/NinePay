/**React Imports */
import { View } from 'react-native';
import React, { useEffect, useState } from 'react';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/*Local Import*/
import { ForgotStyles as styles } from './styles';
import OtpContent from '../../../components/modal-content/otp-content/OtpContent';
import { ForgetFormValues } from '../types/AuthFormTypes';
import { ForgetBuilder, ForgotSchema } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';

/**Components */
import Button from '../../../components/button/Button';
import ActionModal from '../../../components/action-modal/ActionModal';

/*Main export*/
const ForgotForm: React.FC = () => {
    const [otpModal, setOtpModal] = useState<boolean>(false);

    const { control, handleSubmit, watch, setValue } =
        useForm<ForgetFormValues>({
            resolver: yupResolver(ForgotSchema),
        });
    const OnSubmit = (data: ForgetFormValues) => {
        console.log(data);
        setOtpModal(true);
    };
    const phoneNumber = watch('userId');

    useEffect(() => {
        setValue('userId', '7750096574');
    }, [setValue, phoneNumber]);

    return (
        <View style={styles.np_form_content}>
            {ForgetBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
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
                    header: 'Verify Code',
                    onCloseModal: () => setOtpModal(false),
                }}
            >
                <OtpContent
                    {...{
                        phoneNumber,
                        setOtpModal,
                        isForgetPassword: true,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default ForgotForm;
