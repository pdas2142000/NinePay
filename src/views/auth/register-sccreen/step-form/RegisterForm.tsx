/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect } from 'react';

/** Local Import*/
import { RegisterScreenStyles as styles } from '../styles';
import {
    RegisterBuilder,
    RegisterSchema,
} from '../../../../components/forms/core';
import { RegisterFormValues } from '../../types/AuthFormTypes';

/**Components */
import DropdownForm from '../../../../components/forms/fields/dropdown-form/DropdownForm';
import { InputForm } from '../../../../components/forms/fields';
import Button from '../../../../components/button/Button';

/** Liabary*/
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useLocation } from '../../../../viewmodels/auth-viewmodels/registerViewmodels';

/** Types*/
interface RegisterFormProps {
    nextStep: () => void;
}

/** Main export*/
const RegisterForm: React.FC<RegisterFormProps> = ({ nextStep }) => {
    const { control, handleSubmit, setValue, watch } =
        useForm<RegisterFormValues>({
            resolver: yupResolver(RegisterSchema),
            defaultValues: {
                role: {
                    id: '',
                    value: '',
                },
            },
        });
    const Navigation = useNavigation<any>();

    const pincode = watch('pincode');

    const { data: locationData, isLoading } = useLocation(pincode);
    const district = locationData?.[0]?.PostOffice?.[0]?.District;
    const state = locationData?.[0]?.PostOffice?.[0]?.State;

    const onSubmit = (data: any) => {
        console.log(data);
        nextStep();
    };

    useEffect(() => {
        // setValue('fullname', 'pratik das');
        // setValue('email', 'pdas2142000@gmail.com');
        // setValue('phone', '7750096574');
        // setValue('role', { id: 'distributor', value: 'Distributor' });
        setValue('district', district);
        setValue('state', state);
        // setValue('pincode', '700100');
        // setValue('full_address', 'ahmedabad');
        // setValue('pan_number', 'AAAAA1234A');
        // setValue('aadhaar_number', '789654125365');
    });

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('LoginScreen');
    }, [Navigation]);

    return (
        <View style={styles.np_form_content}>
            {RegisterBuilder(control).map((item: any, index: number) => {
                if (item.type === 'text') {
                    return (
                        <InputForm
                            key={index}
                            {...item}
                            isLoading={isLoading}
                        />
                    );
                } else if (item.type === 'dropdown') {
                    return <DropdownForm key={index} {...item} />;
                }
            })}

            <View style={styles.np_footer_wrapper}>
                <Button
                    {...{
                        title: 'Next',
                        onPress: handleSubmit(onSubmit),
                        loading: false,
                        disabled: false,
                    }}
                />
                <View
                    style={[
                        styles.np_footer_container,
                        styles.np_register_footer,
                    ]}
                >
                    <Text style={styles.np_text}>
                        All ready have an account?
                    </Text>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={onNavigationScreen}
                    >
                        <Text style={styles.np_link}>Login</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default RegisterForm;
