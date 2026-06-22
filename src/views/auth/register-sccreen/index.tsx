/**React Imports */
import { View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import React from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from './styles';
import RegisterHeader from './register-header/RegisterHeader';
import HeaderInfo from './register-header/HeaderInfo';

/*Components */
import UploadDocumentForm from './step-form/UploadDocumentForm';
import DocumentReview from './step-form/DocumentReview';
import ProfileDetailsForm from './step-form/ProfileDetailsForm';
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
        <KeyboardAvoidingView
            style={styles.np_container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.np_header_wrapper}>
                    <RegisterHeader currentStep={step} />
                </View>
                <View style={styles.np_content}>
                    <View style={styles.np_form_wrapper}>
                        <HeaderInfo {...stepInfo} />
                    </View>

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
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default RegisterScreen;
