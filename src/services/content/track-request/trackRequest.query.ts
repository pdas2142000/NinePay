import { useInfiniteQuery } from '@tanstack/react-query';
import { getTicketRequest } from './trackRequest.api';
import { TrackRequestFilterData } from '../../../models/content-models/track-request/trackRequest.model';
import { queryKeys } from '../../../services/config/queryKeys';

export const useTrackRequest = (
    userId: string | null,
    filterData: TrackRequestFilterData,
) => {
    return useInfiniteQuery({
        queryKey: queryKeys.TrackRequestKey(userId ?? '', filterData),
        queryFn: ({ pageParam }: { pageParam: number }) =>
            getTicketRequest(userId!, filterData, pageParam),
        enabled: !!userId,
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            const currentPage = lastPage.pageable.pageNumber;
            const totalPages = lastPage.totalPages;

            return currentPage + 1 < totalPages ? currentPage + 1 : undefined;
        },
    });
};
