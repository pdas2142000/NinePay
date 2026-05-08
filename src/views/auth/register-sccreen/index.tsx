/**React Imports */
import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from './styles';
import RegisterHeader from './RegisterHeader';
import HeaderInfo from './HeaderInfo';

/* Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';
import { RegisterFormValues } from '../types/AuthFormTypes';
import { RegisterSchema } from '../../../components/forms/core';
import { colors } from '../../../theme';

/*Components */
import StatusButton from '../../../components/status-button/StatusButton';
import RegisterForm from './RegisterForm';
import Button from '../../../components/button/Button';
import UploadDocumentForm from './UploadDocumentForm';

/*Main export*/
const RegisterScreen: React.FC = () => {
    const [step, setStep] = useState<number>(1);

    const Navigation = useNavigation<any>();

    const { control: RegisterControl, handleSubmit: RegisterHandleSubmit } =
        useForm<RegisterFormValues>({
            defaultValues: {
                role: {
                    id: '',
                    value: '',
                },
            },
        });
    const { control: DocumentControl, handleSubmit: DocumentHandleSubmit } =
        useForm<any>();
    //     {
    //     resolver: yupResolver(RegisterSchema),
    // }

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const RegisterOnSubmit = (data: RegisterFormValues) => {
        console.log('RegisterOnSubmit', data);
        nextStep();
    };
    const DocumentOnSubmit = (data: RegisterFormValues) => {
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
                                'Review your details and documents before submitting your registration form.',
                        }}
                    />
                );
            default:
                return null;
        }
    };

    const globalSubmit = (stepNo: Number) => {
        if (stepNo === 1) {
            return RegisterHandleSubmit(RegisterOnSubmit);
        } else {
            return DocumentHandleSubmit(DocumentOnSubmit);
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
                                control: RegisterControl,
                            }}
                        />
                    ) : step === 2 ? (
                        <UploadDocumentForm
                            {...{
                                control: DocumentControl,
                            }}
                        />
                    ) : (
                        <Text>Step 3</Text>
                    )}

                    <View style={styles.np_footer_wrapper}>
                        <Button
                            {...{
                                title: 'Next',
                                onPress: globalSubmit(step),
                                loading: false,
                                disabled: false,
                            }}
                        />
                        {step > 1 ? (
                            <View>
                                <StatusButton
                                    {...{
                                        onPress: prevStep,
                                        Color: colors.np_primary + '12',
                                        textColor: colors.np_secondary,
                                        text: 'Go Back',
                                    }}
                                />
                            </View>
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
