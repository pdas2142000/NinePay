/** React Imports */
import { useCallback } from 'react';

/**Liabaries */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import useScrollHandler from '@hooks/useScrollHandler';
import { useFocusEffect } from '@react-navigation/native';

/**Local Import */
import { RegisterRoleSchema } from '../RegisterSchema';
import { navigate } from '../../../../navigation/navigationService';
import { useAuthActions } from '../../../../store/auth/auth.selector';

/**Main export */
const useSetRoleViewModel = () => {
    const { onScroll, scrollRef, scrollY } = useScrollHandler();
    const { setVerificationStep, clearFormData } = useAuthActions();

    /**Role Form Hook*/
    const { control: roleControl, handleSubmit: roleSubmit } = useForm<{
        role: string;
    }>({
        resolver: yupResolver(RegisterRoleSchema),
        mode: 'onChange',
    });

    const onSubmit = roleSubmit((data) => {
        setVerificationStep('role', data.role);
        navigate('VerifyScreen');
    });

    /**Clear store*/
    useFocusEffect(
        useCallback(() => {
            clearFormData();
        }, [clearFormData]),
    );


    return {
        onScroll,
        scrollRef,
        scrollY,
        roleControl,
        onSubmit,
    };
};

export default useSetRoleViewModel;
