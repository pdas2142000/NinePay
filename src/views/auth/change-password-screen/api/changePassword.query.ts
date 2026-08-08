import { useMutation } from '@tanstack/react-query';
import { ChangePasswordPayloadProps } from '../model/changePassword.model';
import { forcePasswordChange } from './changePassword.service';

/** Provides the forced-password-change mutation. */
export const useForcePasswordChangeQuery = () => {
    return useMutation({
        mutationFn: (data: ChangePasswordPayloadProps) =>
            forcePasswordChange(data),
    });
};
