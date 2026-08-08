import { useMutation } from '@tanstack/react-query';
import { ForgotPayload } from '../model/forgot.model';
import { forgetPasswordUser } from './forgot.service';

/** Provides the password-reset OTP mutation. */
export const useForgetPasswordQuery = () => {
    return useMutation({
        mutationFn: (data: ForgotPayload) => forgetPasswordUser(data),
    });
};
