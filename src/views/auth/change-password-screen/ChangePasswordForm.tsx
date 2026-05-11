/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ms } from '../../../theme';
import { ChangePasswordBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';
import { ChangePasswordSchema } from '../../../components/forms/core/form-schemas/changePasswordSchema';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Components */
import Button from '../../../components/button/Button';
import { ChangePasswordFormValues } from '../types/AuthFormTypes';

/*Main export*/
const ChangePasswordForm: React.FC = () => {
    const { control, handleSubmit } = useForm<ChangePasswordFormValues>({
        resolver: yupResolver(ChangePasswordSchema),
    });

    const OnSubmit = (data: ChangePasswordFormValues) => {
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
