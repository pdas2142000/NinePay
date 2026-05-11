import { View } from 'react-native';
import React from 'react';
import { ms } from '../../../theme';
import { ChangePasswordBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';
import { useForm } from 'react-hook-form';
import Button from '../../../components/button/Button';

const ChangePasswordForm: React.FC = () => {
    const { control, handleSubmit } = useForm<any>();

    const OnSubmit = (data: any) => {
        console.log(data);
    };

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
        </View>
    );
};

export default ChangePasswordForm;
