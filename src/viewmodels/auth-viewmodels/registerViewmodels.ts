import { useMutation, useQuery } from '@tanstack/react-query';
import {
    documentUpload,
    getLocationByPincode,
    registerUserPersonalDetails,
    userDocuments,
} from './auth.api';
import { RegisterFormValues } from '../../views/auth/types/AuthFormTypes';
import {
    UploadDocumentPayload,
    UserDocumentsResponse,
    UseUploadDocumentsProps,
} from '../../models/auth-models/registerModal';

/**
 * get location by pincode
 */
export const useLocation = (pincode: string) => {
    return useQuery({
        queryKey: ['location', pincode],
        queryFn: () => getLocationByPincode(pincode),
        enabled: pincode?.length === 6,
    });
};

/**
 * user registration personal details
 * @returns
 */
export const useRegisterUserPersonalDetails = () => {
    return useMutation({
        mutationFn: (data: RegisterFormValues) =>
            registerUserPersonalDetails(data),
    });
};

/**
 * upload documents
 * @param param0
 * @returns
 */
export const useUploadDocuments = ({ userId }: UseUploadDocumentsProps) => {
    return useMutation({
        mutationFn: ({ formData, documentType }: UploadDocumentPayload) => {
            if (!userId) {
                throw new Error('User ID not found');
            }

            return documentUpload(formData, userId, documentType);
        },
    });
};

export const useGetUserDocuments = (userId: string) => {
    return useQuery<UserDocumentsResponse>({
        queryKey: ['user_documents', userId],
        queryFn: () => userDocuments(userId),
        enabled: !!userId,
    });
};
