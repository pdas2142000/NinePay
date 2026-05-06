/**React Imports */
import { Button, View, ScrollView } from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from './styles';
import RegisterHeader from './RegisterHeader';
import HeaderInfo from './HeaderInfo';

/*Main export*/
const RegisterScreen: React.FC = () => {
    const [step, setStep] = useState<number>(1);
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
                    {/* <View style={styles.np_form_wrapper}>
                        {renderStepContent()}
                    </View> */}

                    <Button title="Next" onPress={nextStep} />
                    <Button title="Back" onPress={prevStep} />
                </View>
            </ScrollView>
        </View>
    );
};

export default RegisterScreen;
