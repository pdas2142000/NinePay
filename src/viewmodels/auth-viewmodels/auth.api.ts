import { UserDocumentsResponse } from '../../models/auth-models/registerModal';
import { API, locationApi } from '../../services/appliactionService';
import { RegisterFormValues } from '../../views/auth/types/AuthFormTypes';

/**
 * get location by pincode
 * @param pincode
 * @returns
 */
export const getLocationByPincode = async (pincode: string) => {
    const response = await locationApi.get(`/${pincode}`);
    return response.data;
};

/**
 * user registration personal details
 * @param data
 * @returns
 */
export const registerUserPersonalDetails = async (data: RegisterFormValues) => {
    const response = await API.post('/api/v1/users', data);
    return response.data;
};

/**
 * upload documents
 * @param formData
 * @param userId
 * @param documentType
 * @returns
 */
export const documentUpload = async (
    formData: FormData,
    userId: string,
    documentType: string,
) => {
    const response = await API.post(
        `/api/v1/kyc/${userId}/documents?documentType=${documentType}`,
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        },
    );

    return response.data;
};

export const userDocuments = async (
    userId: string,
): Promise<UserDocumentsResponse> => {
    const response = await API.get(`/api/v1/kyc/${userId}`);
    return response.data;
};
