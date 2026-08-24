/**Library */
import { useQuery } from '@tanstack/react-query';

/**Local Import */
import { getRetailerDocuments } from './document.api';
import { documentKeys } from './document.key';

export const useRetailerDocuments = (userId: string, displayId: string) =>
    useQuery({
        queryKey: documentKeys.list(userId, displayId),
        queryFn: () => getRetailerDocuments(userId, displayId),
        enabled: Boolean(userId && displayId),
    });
