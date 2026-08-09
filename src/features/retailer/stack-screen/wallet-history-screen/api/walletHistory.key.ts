import { FilterData } from '../model/historyFilter.model';

/** Stable cache keys for filtered wallet history. */
export const walletHistoryKeys = {
    list: (userId: string | null, filterData: FilterData) =>
        ['wallet_history', userId, filterData] as const,
};
