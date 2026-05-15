/**React Imports */
import { useCallback, useEffect, useState } from 'react';

/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**Local Import*/
import { LoginSchema } from '../../components/forms/core';

/**Types*/
export interface LoginFormValues {
    userId: string;
    password: string;
}

const STORAGE_KEY = 'REMEMBER_LOGIN'; // storage key

/**Main Export */
const useLoginViewModel = () => {
    const navigation = useNavigation<any>(); // navigation hook

    const [remember, setRemember] = useState<boolean>(false); // remember state
    const [otpModal, setOtpModal] = useState<boolean>(false); // otp modal state

    /**
     * Form hook
     */
    const { control, handleSubmit, watch, setValue } = useForm<LoginFormValues>(
        {
            resolver: yupResolver(LoginSchema), // form validation
            mode: 'onChange', // form validation
        },
    );

    /**
     * Watch phone number
     */
    const phoneNumber = watch('userId');

    /**
     * Load remembered data when component mounts
     */
    useEffect(() => {
        loadRememberedData();
    });

    /**
     * Load remembered data
     */
    const loadRememberedData = async () => {
        try {
            const savedData = await AsyncStorage.getItem(STORAGE_KEY); // get saved data
            if (savedData) {
                const parsedData = JSON.parse(savedData); // parse saved data

                setRemember(true); // set remember state

                setValue('userId', parsedData.userId || ''); // set form values
                setValue('password', parsedData.password || ''); // set form values
            }
        } catch (error) {
            console.log(error); // log error
        }
    };

    /**
     * Handle form submit
     */
    const onSubmit = async (data: LoginFormValues) => {
        try {
            if (remember) {
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)); // save data
            } else {
                await AsyncStorage.removeItem(STORAGE_KEY); // remove data
            }
            setOtpModal(true); // set otp modal state
        } catch (error) {
            console.log(error); // log error
        }
    };

    /**
     * Navigate to forgot screen
     */
    const navigateForgot = useCallback(() => {
        navigation.navigate('ForgotScreen');
    }, [navigation]);

    /**
     * Forced password if user login frist time
     */
    const isFourcedPassword = false;

    /**
     * Close otp modal
     */
    const onModalClose = () => {
        setOtpModal(false); // set otp modal state
    };
    
    return {
        control,
        remember,
        setRemember,
        otpModal,
        setOtpModal,
        phoneNumber,
        handleSubmit,
        onSubmit,
        navigateForgot,
        isFourcedPassword,
        onModalClose,
    };
};

export default useLoginViewModel;