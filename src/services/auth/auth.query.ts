import { useMutation } from '@tanstack/react-query';
import {
    ForgotPayload,
    SetNewPasswordPayload,
} from '../../views/auth/types/AuthFormTypes';
import { ForgetPasswordUser, SetNewPassword } from './auth.api';

/**
 * forget password
 * @returns
 */
export const useForgetPasswordQuery = () => {
    return useMutation({
        mutationFn: (data: ForgotPayload) => ForgetPasswordUser(data),
    });
};

/**
 * set new password
 * @returns
 */
export const useSetNewPasswordQuery = () => {
    return useMutation({
        mutationFn: (data: SetNewPasswordPayload) => SetNewPassword(data),
    });
};
