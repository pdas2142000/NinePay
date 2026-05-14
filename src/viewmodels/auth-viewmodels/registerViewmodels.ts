import { useMutation, useQuery } from '@tanstack/react-query';
import {
    agreeDeclaration,
    documentUpload,
    getLocationByPincode,
    registerUserPersonalDetails,
    userDocuments,
    userInformation,
    userSingleDocument,
} from './auth.api';
import { RegisterFormValues } from '../../views/auth/types/AuthFormTypes';
import {
    UploadDocumentPayload,
    UserDocumentsResponse,
    UserReviewResponse,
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
        staleTime: 1000 * 60 * 5,
        retry: false,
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

/**
 * get user documents
 * @param userId
 * @returns
 */
export const useGetUserDocuments = (userId: string) => {
    return useQuery<UserDocumentsResponse>({
        queryKey: ['user_documents', userId],
        queryFn: () => userDocuments(userId),
        enabled: !!userId,
    });
};

/**
 *  get user information
 * @param userId
 * @returns
 */
export const useGetUserInformation = (userId: string) => {
    return useQuery<UserReviewResponse>({
        queryKey: ['user_information', userId],
        queryFn: () => userInformation(userId),
        enabled: !!userId,
    });
};

/**
 * get single document
 * @param id
 * @returns
 */
export const useGetSingleDocument = (id: string) => {
    return useQuery<Blob>({
        queryKey: ['single_document', id],
        queryFn: () => userSingleDocument(id),
        enabled: !!id,
    });
};

export const useAgreeDeclaration = (userId: string) => {
    return useMutation({
        mutationFn: () => agreeDeclaration(userId),
    });
};
