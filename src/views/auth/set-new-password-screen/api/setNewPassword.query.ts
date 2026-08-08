import { useMutation } from '@tanstack/react-query';
import { SetNewPasswordPayload } from '../model/setNewPassword.model';
import { setNewPassword } from './setNewPassword.service';

/** Provides the reset-password confirmation mutation. */
export const useSetNewPasswordQuery = () => {
    return useMutation({
        mutationFn: (data: SetNewPasswordPayload) => setNewPassword(data),
    });
};
