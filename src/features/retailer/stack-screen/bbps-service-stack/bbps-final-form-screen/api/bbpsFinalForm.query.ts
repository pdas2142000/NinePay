/**Libraries */
import { useMutation, useQuery } from '@tanstack/react-query';

/**Local Imports */
import {
    fetchBbpsBill,
    getCurrentBillerMetadata,
} from './bbpsFinalForm.api';
import { bbpsFinalFormKeys } from './bbpsFinalForm.key';

/**Types */
import type {
    BbpsBillerMetadataResponse,
    BbpsFetchBillPayload,
    BbpsFetchBillResponse,
} from '../model/bbpsFinalForm.model';

export const useCurrentBillerMetadata = (
    userId: string | null,
    billerId: number | string,
) =>
    useQuery<BbpsBillerMetadataResponse>({
        queryKey: bbpsFinalFormKeys.metadata(userId ?? '', billerId),
        queryFn: () => getCurrentBillerMetadata(userId!, billerId),
        enabled: !!userId && !!billerId,
    });

export const useFetchBbpsBill = () =>
    useMutation<BbpsFetchBillResponse, Error, BbpsFetchBillPayload>({
        mutationFn: fetchBbpsBill,
    });
