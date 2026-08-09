import { makeRequest } from '@comp/make-request/MakeRequest';
import { locationApi } from '@services/config/api';
import {
    DeclarationResponse,
    UserDocumentsResponse,
    UserReviewResponse,
} from '@features/retailer/stack-screen/details-screen/model/documentReview.model';

/** Gets location details for a six-digit pincode. */
export const getLocationByPincode = async (pincode: string) => {
    const response = await locationApi.get(`/${pincode}`);
    return response.data;
};

/** Gets a user's KYC documents. */
export const userDocuments = async (
    userId: string,
): Promise<UserDocumentsResponse> => {
    return makeRequest<UserDocumentsResponse>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/kyc/${userId}`,
    });
};

/** Gets a user's profile information for the review flow. */
export const userInformation = async (
    userId: string,
): Promise<UserReviewResponse> => {
    return makeRequest<UserReviewResponse>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/users/${userId}`,
    });
};

/** Gets the downloadable URL for an uploaded document. */
export const userSingleDocument = async (
    id: string,
    apiType?: string,
): Promise<Blob> => {
    return makeRequest<Blob>({
        service: apiType === 'shop' ? 'wallet' : 'onboard',
        method: 'get',
        url:
            apiType === 'shop'
                ? `/api/v1/users/wallet-profile/document/${id}/presigned-url`
                : `/api/v1/kyc/document/${id}/presigned-url`,
    });
};

/** Records a user's acceptance of the declaration. */
export const agreeDeclaration = async (
    id: string,
): Promise<DeclarationResponse> => {
    return makeRequest<DeclarationResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/users/${id}/agree-declaration`,
    });
};
