/**Library */
import { useMutation, useQuery } from '@tanstack/react-query';

/**Local Import */
import {
    agreeDeclaration,
    getLocationByPincode,
    userInformation,
    userSingleDocument,
} from './details.api';
import { useUserKycQuery } from '@features/retailer/shared/api/retailerShared.query';
import { detailsKeys } from './details.key';

export const useLocation = (pincode: string) =>
    useQuery({
        queryKey: detailsKeys.location(pincode),
        queryFn: () => getLocationByPincode(pincode),
        enabled: pincode?.length === 6,
        staleTime: 1000 * 60 * 5,
        retry: false,
    });

/** Queries a user's KYC documents. */
export const useGetUserDocuments = (userId: string) =>
    useUserKycQuery(
        userId,
        detailsKeys.documents(userId),
        !!userId,
    );

/** Queries a user's information for profile review. */
export const useGetUserInformation = (userId: string) =>
    useQuery({
        queryKey: detailsKeys.userInformation(userId),
        queryFn: () => userInformation(userId),
        enabled: !!userId,
    });

/** Queries a single document's downloadable URL. */
export const useGetSingleDocument = (id: string, apiType?: string) =>
    useQuery({
        queryKey: detailsKeys.singleDocument(id, apiType),
        queryFn: () => userSingleDocument(id, apiType),
        enabled: !!id,
    });

/** Provides the declaration-acceptance mutation. */
export const useAgreeDeclaration = (userId: string) =>
    useMutation({
        mutationFn: () => agreeDeclaration(userId),
    });
