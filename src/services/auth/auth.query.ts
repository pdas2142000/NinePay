import { useMutation, useQuery } from '@tanstack/react-query';
import {
    AddFCM,
    agreeDeclaration,
    documentUpload,
    ForcePasswordChange,
    ForgetPasswordUser,
    getLocationByPincode,
    loginUser,
    OtpVerification,
    registerUserPersonalDetails,
    SetNewPassword,
    userDocuments,
    userInformation,
    userSingleDocument,
} from '@services/auth/auth.api';
import {
    UserDocumentsResponse,
    UserReviewResponse,
} from '@models/auth-models/documentReview.model';
import {
    UploadDocumentPayload,
    UseUploadDocumentsProps,
} from '@models/auth-models/uploadDocument.model';
import { ProfileDetailsFormValues } from '@models/auth-models/profileDetails.model';
import { ForgotPayload } from '@models/auth-models/forgot.model';
import { SetNewPasswordPayload } from '@models/auth-models/setNewPassword.model';
import { LoginFormValues } from '@models/auth-models/login.model';
import { ChangePasswordPayloadProps } from '@models/auth-models/changePassword.model';
import { RegisterDeviceRequest } from '@models/auth-models/otp.model';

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
        mutationFn: (data: ProfileDetailsFormValues) =>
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
export const useGetSingleDocument = (id: string,apiType?:string) => {
    return useQuery<Blob>({
        queryKey: ['single_document', id, apiType],
        queryFn: () => userSingleDocument(id,apiType),
        enabled: !!id,
    });
};

export const useAgreeDeclaration = (userId: string) => {
    return useMutation({
        mutationFn: () => agreeDeclaration(userId),
    });
};

/**
 * forget password
 * @returns
 */
export const useForgetPasswordQuery = () => {
    return useMutation({
        mutationFn: (data: ForgotPayload) => ForgetPasswordUser(data),
    });
};

/**
 * set new password
 * @returns
 */
export const useSetNewPasswordQuery = () => {
    return useMutation({
        mutationFn: (data: SetNewPasswordPayload) => SetNewPassword(data),
    });
};

/**
 * Login user
 * @returns
 */
export const useLoginUserQuery = () => {
    return useMutation({
        mutationFn: (data: LoginFormValues) => loginUser(data),
    });
};

/**
 * Login user
 * @returns
 */
export const useForcePasswordChangeQuery = () => {
    return useMutation({
        mutationFn: (data: ChangePasswordPayloadProps) =>
            ForcePasswordChange(data),
    });
};

export const useOtpVerificationQuery = () => {
    return useMutation({
        mutationFn: (data: any) => OtpVerification(data),
    });
};

export const useAddFCM = () => { 
    return useMutation({
        mutationFn: (data: RegisterDeviceRequest) => AddFCM(data),
    });
};
