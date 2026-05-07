/**React Imports */
import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from './styles';
import RegisterHeader from './RegisterHeader';
import HeaderInfo from './HeaderInfo';
import { useForm } from 'react-hook-form';
import RegisterForm from './RegisterForm';
import { yupResolver } from '@hookform/resolvers/yup';
import { RegisterFormValues } from '../types/AuthFormTypes';
import { RegisterSchema } from '../../../components/forms/core';
import Button from '../../../components/button/Button';
import { useNavigation } from '@react-navigation/native';

/*Main export*/
const RegisterScreen: React.FC = () => {
    const [step, setStep] = useState<number>(1);

    const Navigation = useNavigation<any>();

    const { control, handleSubmit } = useForm<RegisterFormValues>();
    //     {
    //     resolver: yupResolver(RegisterSchema),
    // }

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const OnSubmit = (data: RegisterFormValues) => {
        console.log(data);
        nextStep();
    };

    const renderStepContent = () => {
        switch (step) {
            case 1:
                return (
                    <HeaderInfo
                        {...{
                            title: 'Enter Your ',
                            subText: 'Personal Details ',
                            description:
                                'Enter your personal details such as name, phone number, PAN, and Aadhaar to begin registration.',
                        }}
                    />
                );
            case 2:
                return (
                    <HeaderInfo
                        {...{
                            title: 'Upload Identity ',
                            subText: 'Documents',
                            description:
                                'Please upload valid identity documents such as PAN and Aadhaar for verification purposes.',
                        }}
                    />
                );
            case 3:
                return (
                    <HeaderInfo
                        {...{
                            title: 'Review Your ',
                            subText: 'Documents',
                            description:
                                'Review the details and documents you have provided to ensure everything is correct before submitting your registration.',
                        }}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <View style={styles.np_container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.np_header_wrapper}>
                    <RegisterHeader
                        {...{
                            currentStep: step,
                        }}
                    />
                </View>
                <View style={styles.np_content}>
                    <View style={styles.np_form_wrapper}>
                        {renderStepContent()}
                    </View>

                    {step === 1 ? (
                        <RegisterForm
                            {...{
                                control,
                            }}
                        />
                    ) : step === 2 ? (
                        <Text>Step 2</Text>
                    ) : (
                        <Text>Step 3</Text>
                    )}

                    <View>
                        <Button
                            {...{
                                title: 'Next',
                                onPress: handleSubmit(OnSubmit),
                                loading: false,
                                disabled: false,
                            }}
                        />
                        {step > 1 ? (
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.np_back_button}
                                onPress={prevStep}
                            >
                                <Text style={styles.np_back_text}>Go Back</Text>
                            </TouchableOpacity>
                        ) : (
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
                                    onPress={() =>
                                        Navigation.navigate('LoginScreen')
                                    }
                                >
                                    <Text style={styles.np_link}>Login</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

export default RegisterScreen;
