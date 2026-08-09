import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    SetNewPasswordPayload,
    SetNewPasswordResponse,
} from '../model/setNewPassword.model';

/** Updates the password after a reset OTP has been verified. */
export const setNewPassword = async (
    data: SetNewPasswordPayload,
): Promise<SetNewPasswordResponse> => {
    return makeRequest<SetNewPasswordResponse>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/forget-password/confirm',
        data,
    });
};
