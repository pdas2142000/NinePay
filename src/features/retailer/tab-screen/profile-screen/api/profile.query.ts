/**Library */
import { useMutation, useQuery } from '@tanstack/react-query';

/**Local Import */
import { userDetails, userLogout } from './profile.api';
import { useUserKycQuery } from '@features/retailer/shared/api/retailerShared.query';
import { LogoutPayload, userDetailsType } from '../model/profile.model';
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
    return useUserKycQuery(
        userId ?? '',
        profileKeys.kycDetails(userId ?? ''),
        !!userId,
    );
};
