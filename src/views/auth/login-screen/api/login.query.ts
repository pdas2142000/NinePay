import { useMutation } from '@tanstack/react-query';
import { LoginFormValues } from '../model/login.model';
import { loginUser } from './login.service';

/** Provides the login mutation for the login screen. */
export const useLoginUserQuery = () => {
    return useMutation({
        mutationFn: (data: LoginFormValues) => loginUser(data),
    });
};
