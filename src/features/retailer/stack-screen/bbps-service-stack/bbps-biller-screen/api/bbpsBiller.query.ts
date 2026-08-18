/**Libraries */
import { useInfiniteQuery } from '@tanstack/react-query';

/**Local Imports */
import { getBillers } from './bbpsBiller.api';
import { bbpsBillerKeys } from './bbpsBiller.key';

/**Types */
import type { BbpsBillersPageResponse } from '../model/bbpsBiller.model';

export const useBillers = (
    userId: string | null,
    subServiceId: number | string,
) =>
    useInfiniteQuery<BbpsBillersPageResponse>({
        queryKey: bbpsBillerKeys.list(userId ?? '', subServiceId),
        queryFn: ({ pageParam }) =>
            getBillers(userId!, subServiceId, pageParam as number),
        initialPageParam: 0,
        getNextPageParam: (lastPage) =>
            lastPage.last ? undefined : lastPage.currentPage + 1,
        enabled: !!userId && !!subServiceId,
    });
