/**React Imports */
import React, { useState } from 'react';

/*Local Import*/
import AuthLayout from '../auth-layout';
import { ForgetFormValues } from '../types/AuthFormTypes';
import ForgotForm from './ForgotForm';
import { ForgotSchema } from '../../../components/forms/core';

/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Components */
import Button from '../../../components/button/Button';
import ActionModal from '../../../components/action-modal/ActionModal';
import { Text } from 'react-native';

/*Main export*/
const ForgotScreen: React.FC = () => {
    const [showModal, SetShowModal] = useState<boolean>(false);

    const { control, handleSubmit } = useForm<ForgetFormValues>({
        resolver: yupResolver(ForgotSchema),
    });
    const OnSubmit = (data: ForgetFormValues) => {
        console.log(data);
        SetShowModal(true);
    };
    return (
        <AuthLayout
            {...{
                title: 'Welcome Back!',
                subText: 'Please login to your account',
                isGoback: true,
            }}
        >
            <ForgotForm
                {...{
                    control,
                }}
            />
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
                    isModalVisible: showModal,
                    setIsModalVisible: SetShowModal,
                    header: 'Verify Code',
                    onCloseModal: () => SetShowModal(false),
                }}
            >
                <Text>helo</Text>
            </ActionModal>
        </AuthLayout>
    );
};

export default ForgotScreen;
