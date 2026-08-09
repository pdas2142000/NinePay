import { makeRequest } from '@comp/make-request/MakeRequest';
import { SetNewPasswordResponse } from '../../set-new-password-screen/model/setNewPassword.model';
import { ChangePasswordPayloadProps } from '../model/changePassword.model';

/** Changes a logged-in user's password when a change is required. */
export const forcePasswordChange = async (
    data: ChangePasswordPayloadProps,
): Promise<SetNewPasswordResponse> => {
    return makeRequest<SetNewPasswordResponse>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/auth/set-password',
        data,
    });
};
