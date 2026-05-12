/**React Imports */
import { Text, ToastAndroid, TouchableOpacity, View } from 'react-native';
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
import {
    useLocation,
    useRegisterUserPersonalDetails,
} from '../../../../viewmodels/auth-viewmodels/registerViewmodels';
import { useUserProfile } from '../../../../context/user-profile-context/UserProfileContext';

/** Types*/
interface RegisterFormProps {
    nextStep: () => void;
    setStep: React.Dispatch<React.SetStateAction<number>>;
}

/** Main export*/
const RegisterForm: React.FC<RegisterFormProps> = ({ nextStep, setStep }) => {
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

    const { mutate, isPending } = useRegisterUserPersonalDetails();
    const Navigation = useNavigation<any>();
    const { setUser } = useUserProfile();

    const pincode = watch('pincode');
    const { data: locationData, isLoading } = useLocation(pincode);
    const district = locationData?.[0]?.PostOffice?.[0]?.District;
    const state = locationData?.[0]?.PostOffice?.[0]?.State;

    const onSubmit = (data: RegisterFormValues) => {
        const payload: any = {
            role: data.role.id,
            onboardedBy: null,
            fullName: data.fullname,
            email: data.email,
            phone: data.phone,
            panNumber: data.pan_number,
            aadhaarNumber: data.aadhaar_number,
            gstin: data.gstin || null,
            state: data.state,
            city: data.district,
            pincode: data.pincode,
            fullAddress: data.full_address,
        };
        mutate(payload, {
            onSuccess: (res) => {
                console.log('object', res);
                if (res?.registrationStatus === 'DETAILS_SUBMITTED') {
                    setUser(res);
                    nextStep();
                    // toast.success('Details submitted successfully');
                    ToastAndroid.show(
                        'Details submitted successfully',
                        ToastAndroid.TOP,
                    );
                }
                if (res?.registrationStatus === 'DOCUMENTS_UPLOADED') {
                    setStep(3);
                    setUser(res);
                    ToastAndroid.show(
                        'Documents already uploaded',
                        ToastAndroid.SHORT,
                    );
                }
            },
        });
    };

    useEffect(() => {
        // setValue('fullname', 'Ranjan kumar');
        // setValue('email', 'pratikkumardas2000@gmail.com');
        // setValue('phone', '7842617925');
        setValue('district', district);
        setValue('state', state);
        // setValue('pincode', '756048');
        // setValue('full_address', 'khaira kantapada baleswar');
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
                        loading: isPending,
                        disabled: isPending,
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
