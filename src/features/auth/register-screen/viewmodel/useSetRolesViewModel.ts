/** React Imports */
import { useCallback } from 'react';

/**Liabaries */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import useScrollHandler from '@hooks/useScrollHandler';
import { useFocusEffect } from '@react-navigation/native';

/**Local Import */
import { RegisterRoleSchema } from '../schema/register.schema';
import { navigate } from '../../../../navigation/navigationService';
import { useAuthActions } from '../../../../store/auth/auth.selector';

/**
 * Starts a fresh registration attempt, captures the selected role, and then
 * moves the user to the identity-verification step.
 */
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

    /** Values consumed by SetRolesScreen for its scrollable role form. */
    return {
        /** Scroll handler for the screen's animated header/content. */
        onScroll,
        /** Ref attached to the screen scroll container. */
        scrollRef,
        /** Animated scroll position used by the layout. */
        scrollY,
        /** React Hook Form control used by the role dropdown. */
        roleControl,
        /** Validates, stores, and advances the selected registration role. */
        onSubmit,
    };
};

export default useSetRoleViewModel;
