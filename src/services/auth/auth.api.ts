import { LoginFormValues } from '../../viewmodels/auth-viewmodels/useLoginViewModel';
import { ForgotPayload, SetNewPasswordPayload } from '../../views/auth/types/AuthFormTypes';
import { API } from '../config/api';

/**
 * login user
 * @param data 
 * @returns 
 */
export const loginUser = async (data: LoginFormValues) => {
    const response = await API.post('/api/v1/users', data);
    return response.data;
};

/**
 * forget password
 * @param data 
 * @returns 
 */
export const ForgetPasswordUser = async (data: ForgotPayload) => {
    const response = await API.post('/api/v1/forget-password/otp', data);
    return response.data;
};

export const SetNewPassword = async (data: SetNewPasswordPayload) => {
    const response = await API.post('/api/v1/forget-password/confirm', data);
    return response.data;
};
