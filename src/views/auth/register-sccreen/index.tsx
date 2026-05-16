/**React Imports */
import { View, ScrollView } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from './styles';
import RegisterHeader from './register-header/RegisterHeader';
import HeaderInfo from './register-header/HeaderInfo';

/*Components */
import UploadDocumentForm from './step-form/UploadDocumentForm';
import DocumentReview from './step-form/DocumentReview';
import ProfileDetailsForm from './step-form/ProfileDetailsForm';

/*Main export*/
const RegisterScreen: React.FC = () => {
    const [step, setStep] = useState<number>(1);

    const scrollRef = useRef<ScrollView>(null);

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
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

    useEffect(() => {
        scrollRef.current?.scrollTo({
            y: 0,
            animated: false,
        });
    }, [step]);

    return (
        <View style={styles.np_container}>
            <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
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
                        <ProfileDetailsForm
                            {...{
                                nextStep: nextStep,
                                setStep: setStep,
                            }}
                        />
                    ) : step === 2 ? (
                        <UploadDocumentForm
                            {...{
                                nextStep: nextStep,
                                prevStep: prevStep,
                            }}
                        />
                    ) : (
                        <DocumentReview
                            {...{
                                prevStep: prevStep,
                            }}
                        />
                    )}
                </View>
            </ScrollView>
        </View>
    );
};

export default RegisterScreen;
