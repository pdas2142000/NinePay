import { makeRequest } from '@comp/make-request/MakeRequest';
import { userDetailsType } from '../../../models/content-models/profile/profile.model';

export const userDetails = async (
    userId: string,
): Promise<userDetailsType> => {
    return makeRequest<userDetailsType>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/${userId}`,
    });
};
