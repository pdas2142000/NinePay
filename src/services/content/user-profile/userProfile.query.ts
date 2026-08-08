import { useMutation, useQuery } from '@tanstack/react-query';
import {
    agreeDeclaration,
    getLocationByPincode,
    userDocuments,
    userInformation,
    userSingleDocument,
} from './userProfile.api';

/** Queries location data only when a complete pincode is available. */
export const useLocation = (pincode: string) =>
    useQuery({
        queryKey: ['location', pincode],
        queryFn: () => getLocationByPincode(pincode),
        enabled: pincode?.length === 6,
        staleTime: 1000 * 60 * 5,
        retry: false,
    });

/** Queries a user's KYC documents. */
export const useGetUserDocuments = (userId: string) =>
    useQuery({
        queryKey: ['user_documents', userId],
        queryFn: () => userDocuments(userId),
        enabled: !!userId,
    });

/** Queries a user's information for profile review. */
export const useGetUserInformation = (userId: string) =>
    useQuery({
        queryKey: ['user_information', userId],
        queryFn: () => userInformation(userId),
        enabled: !!userId,
    });

/** Queries a single document's downloadable URL. */
export const useGetSingleDocument = (id: string, apiType?: string) =>
    useQuery({
        queryKey: ['single_document', id, apiType],
        queryFn: () => userSingleDocument(id, apiType),
        enabled: !!id,
    });

/** Provides the declaration-acceptance mutation. */
export const useAgreeDeclaration = (userId: string) =>
    useMutation({
        mutationFn: () => agreeDeclaration(userId),
    });
