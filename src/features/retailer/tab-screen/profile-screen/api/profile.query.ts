import { useMutation, useQuery } from '@tanstack/react-query';
import { userDetails, userKycDetails, userLogout } from './profile.api';
import {
    KYCSubmission,
    LogoutPayload,
    userDetailsType,
} from '../model/profile.model';
import { profileKeys } from './profile.key';

export const useUserDetails = (userId: string | null) => {
    return useQuery<userDetailsType>({
        queryKey: profileKeys.details(userId ?? ''),
        queryFn: () => userDetails(userId!),
        enabled: !!userId,
    });
};

export const useLogoutMutation = () => {
    return useMutation({
        mutationFn: (payload: LogoutPayload) => userLogout(payload),
    });
};

export const useUserKycDetails = (userId: string | null) => {
    return useQuery<KYCSubmission>({
        queryKey: profileKeys.kycDetails(userId ?? ''),
        queryFn: () => userKycDetails(userId!),
        enabled: !!userId,
    });
};
