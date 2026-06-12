import { useQuery } from '@tanstack/react-query';
import { userDetails } from './profile.api';
import { userDetailsType } from '../../../models/content-models/profile/profile.model';
import { queryKeys } from '../../config/queryKeys';

export const useUserDetails = (userId: string | null) => {
    return useQuery<userDetailsType>({
        queryKey: queryKeys.UserProfileProviderKey(userId ?? ''),
        queryFn: () => userDetails(userId!),
        enabled: !!userId,
    });
};
