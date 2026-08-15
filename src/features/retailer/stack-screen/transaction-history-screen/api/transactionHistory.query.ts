/**Local Import */
import { useInfinitePgTransactionsQuery } from '@features/retailer/shared/api/retailerShared.query';
import { transactionHistoryKeys } from '@features/retailer/shared/api/retailerShared.key';

export const usePGTransactionHistory = (userId: string | null) => {
    return useInfinitePgTransactionsQuery(
        userId,
        transactionHistoryKeys.list(userId ?? ''),
        !!userId,
    );
};
