/**React Imports */
import { BackHandler, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect } from 'react';

/** Local Import*/
import { RegisterScreenStyles as styles } from '../styles';
import {
    RegisterBuilder,
    RegisterSchema,
} from '../../../../components/forms/core';
import { RegisterFormValues } from '../../types/AuthFormTypes';
import {
    useLocation,
    useRegisterUserPersonalDetails,
} from '../../../../viewmodels/auth-viewmodels/registerViewmodels';
import { useUserProfile } from '../../../../context/user-profile-context/UserProfileContext';
import { useToast } from '../../../../context/toast-context/ToastContext';

/**Components */
import DropdownForm from '../../../../components/forms/fields/dropdown-form/DropdownForm';
import { InputForm } from '../../../../components/forms/fields';
import Button from '../../../../components/button/Button';

/** Liabary*/
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';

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
    const { setUser, user, clearUser } = useUserProfile();
    const { showToast } = useToast();

    const Navigation = useNavigation<any>();
    const pincode = watch('pincode');

    const { data: locationData, isLoading } = useLocation(pincode);
    const district = user?.city || locationData?.[0]?.PostOffice?.[0]?.District;
    const state = user?.state || locationData?.[0]?.PostOffice?.[0]?.State;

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
                if (res?.registrationStatus === 'DETAILS_SUBMITTED') {
                    showToast('success', 'Details submitted successfully');
                    setUser(res);
                    nextStep();
                }
                if (res?.registrationStatus === 'DOCUMENTS_UPLOADED') {
                    showToast('success', 'Documents already uploaded');
                    setStep(3);
                    setUser(res);
                }
            },
            onError: (error) => {
                if (axios.isAxiosError(error)) {
                    showToast(
                        'error',
                        error.response?.data?.status === 409
                            ? 'user already exist'
                            : 'something went wrong',
                    );
                }
            },
        });
    };

    useEffect(() => {
        setValue('fullname', user?.fullName || '');
        setValue('email', user?.email || '');
        setValue('phone', user?.phone || '');
        setValue('district', district);
        setValue('state', state);
        setValue('role', {
            id: user?.role || '',
            value: user?.role || '',
        });
        setValue('pincode', user?.pincode || '');
        setValue('full_address', user?.fullAddress || '');
        setValue('pan_number', user?.panNumber || '');
        setValue('aadhaar_number', user?.adharNumber || '');
    });

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('LoginScreen');
        clearUser();
    }, [Navigation, clearUser]);

    useEffect(() => {
        const backAction = () => {
            clearUser();
            return false; // allow default back action
        };

        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction,
        );

        return () => backHandler.remove();
    }, [clearUser]);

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
