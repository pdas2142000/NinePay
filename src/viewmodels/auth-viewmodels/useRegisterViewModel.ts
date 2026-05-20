import { useEffect, useRef, useState } from 'react';
import { ScrollView } from 'react-native';

const useRegisterViewModel = () => {
    const [step, setStep] = useState<number>(1);

    const scrollRef = useRef<ScrollView>(null);

    const nextStep = () => {
        if (step < 3) {
            setStep((prev) => prev + 1);
        }
    };
 
    const prevStep = () => {
        if (step > 1) {
            setStep((prev) => prev - 1);
        }
    };

    const stepInfo = {
        1: {
            title: 'Enter Your ',
            subText: 'Personal Details ',
            description:
                'Enter personal details like name, phone, PAN, and Aadhaar for registration.',
        },
        2: {
            title: 'Upload Identity ',
            subText: 'Documents',
            description:
                'Please upload valid identity documents such as PAN and Aadhaar for verification purposes.',
        },
        3: {
            title: 'Review Your ',
            subText: 'Documents',
            description:
                'Review your details and documents before submitting your registration form.',
        },
    };

    useEffect(() => {
        scrollRef.current?.scrollTo({
            y: 0,
            animated: false,
        });
    }, [step]);

    return {
        step,
        setStep,
        nextStep,
        prevStep,
        scrollRef,
        stepInfo: stepInfo[step as keyof typeof stepInfo],
    };
};
export default useRegisterViewModel;
