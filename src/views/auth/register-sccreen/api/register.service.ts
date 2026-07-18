import { makeRequest } from '@comp/make-request/MakeRequest';
import { mobileResponse, mobileType } from '../model/register.model';

export const RegisterPhoneNumberApi = async (
    data: mobileType,
): Promise<mobileResponse> => {
    return makeRequest<mobileResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/sign-up/mobile/send-otp`,
        data,
    });
};
