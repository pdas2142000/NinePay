import { useMutation } from '@tanstack/react-query';
import { changeProfilePassword } from './profileChangePassword.api';
import { ProfileChangePasswordRequest } from '../model/profileChangePassword.model';

export const useProfileChangePasswordQuery = () => {
    return useMutation({
        mutationFn: (data: ProfileChangePasswordRequest) =>
            changeProfilePassword(data),
    });
};
