import { useQuery } from '@tanstack/react-query';
import { getTicketRequest } from './trackRequest.api';
import { SupportTicketListResponse, TrackRequestFilterData } from '../../../models/content-models/track-request/trackRequest.model';
import { queryKeys } from '../../../services/config/queryKeys';

export const useTrackRequest = (userId: string | null,filterData:TrackRequestFilterData) => {
    return useQuery<SupportTicketListResponse>({
        queryKey: queryKeys.TrackRequestKey(userId ?? '',filterData),
        queryFn: () => getTicketRequest(userId!,filterData),
        enabled: !!userId,
    });
};
