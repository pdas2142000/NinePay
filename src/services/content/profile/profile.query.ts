import { useMutation, useQuery } from '@tanstack/react-query';
import { userDetails, userLogout } from './profile.api';
import {
    LogoutPayload,
    userDetailsType,
} from '@models/content-models/profile/profile.model';
import { queryKeys } from '../../config/queryKeys';

export const useUserDetails = (userId: string | null) => {
    return useQuery<userDetailsType>({
        queryKey: queryKeys.UserProfileProviderKey(userId ?? ''),
        queryFn: () => userDetails(userId!),
        enabled: !!userId,
    });
};

export const useLogoutMutation = () => {
    return useMutation({
        mutationFn: (payload: LogoutPayload) => userLogout(payload),
    });
};
