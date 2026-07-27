import { yupResolver } from '@hookform/resolvers/yup';
import useScrollHandler from '@hooks/useScrollHandler';
import { useForm } from 'react-hook-form';
import { RegisterRoleSchema } from '../RegisterSchema';
import { useAuthActions } from '../../../../store/auth/auth.selector';
import { navigate } from '../../../../navigation/navigationService';
import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

const useSetRoleViewModel = () => {
    const { onScroll, scrollRef, scrollY } = useScrollHandler();
    const { setVerificationStep, clearFormData } = useAuthActions();

    /**
     * Role Form Hook
     */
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

    /**
     * Clear store
     */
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
