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
import AnimateView from '../../../components/animate-view/AnimateView';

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
                                'Enter personal details like name, phone, PAN, and Aadhaar for registration.',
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
                <AnimateView delay={100} translateY={-15}>
                    <View style={styles.np_header_wrapper}>
                        <RegisterHeader currentStep={step} />
                    </View>
                </AnimateView>
                <View style={styles.np_content}>
                    <AnimateView
                        key={`step-content-${step}`}
                        delay={250}
                        initialScale={0.97}
                        translateY={25}
                    >
                        <View style={styles.np_form_wrapper}>
                            {renderStepContent()}
                        </View>
                    </AnimateView>
                    <AnimateView
                        key={`step-form-${step}`}
                        delay={350}
                        initialScale={0.98}
                        translateY={30}
                    >
                        <>
                            {step === 1 ? (
                                <ProfileDetailsForm
                                    nextStep={nextStep}
                                    setStep={setStep}
                                />
                            ) : step === 2 ? (
                                <UploadDocumentForm
                                    nextStep={nextStep}
                                    prevStep={prevStep}
                                />
                            ) : (
                                <DocumentReview prevStep={prevStep} />
                            )}
                        </>
                    </AnimateView>
                </View>
            </ScrollView>
        </View>
    );
};

export default RegisterScreen;
