import { useMutation } from '@tanstack/react-query';
import { LoginRequest } from '../model/login.model';
import { loginUser } from './login.api';

/** Provides the login mutation for the login screen. */
export const useLoginUserQuery = () => {
    return useMutation({
        mutationFn: (data: LoginRequest) => loginUser(data),
    });
};
