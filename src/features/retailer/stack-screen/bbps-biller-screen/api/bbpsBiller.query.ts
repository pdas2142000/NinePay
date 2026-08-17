/**Libraries */
import { useQuery } from '@tanstack/react-query';

/**Local Imports */
import { getBillers } from './bbpsBiller.api';
import { bbpsBillerKeys } from './bbpsBiller.key';

/**Types */
import type { BbpsBillerResponse } from '../model/bbpsBiller.model';

export const useBillers = (
    userId: string | null,
    subServiceId: number | string,
) =>
    useQuery<BbpsBillerResponse[]>({
        queryKey: bbpsBillerKeys.list(userId ?? '', subServiceId),
        queryFn: () => getBillers(userId!, subServiceId),
        enabled: !!userId && !!subServiceId,
    });
