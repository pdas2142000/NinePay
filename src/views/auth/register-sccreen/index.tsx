/**React Imports */
import { View, ScrollView } from 'react-native';
import React from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from './styles';
import RegisterHeader from './register-header/RegisterHeader';
import HeaderInfo from './register-header/HeaderInfo';

/*Components */
import UploadDocumentForm from './step-form/UploadDocumentForm';
import DocumentReview from './step-form/DocumentReview';
import ProfileDetailsForm from './step-form/ProfileDetailsForm';
import AnimateView from '../../../components/common/animate-view/AnimateView';
import useRegisterViewModel from '../../../viewmodels/auth-viewmodels/useRegisterViewModel';

/*Main export*/
const RegisterScreen: React.FC = () => {
    /**
     * Register Screen ViewModel
     */
    const {
        step, // current active registration step
        nextStep, // move to next step
        prevStep, // move to previous step
        setStep, // manually update current step
        scrollRef, // scrollview reference for auto scroll handling
        stepInfo, // current step header information
    } = useRegisterViewModel();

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
                            <HeaderInfo {...stepInfo} />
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
