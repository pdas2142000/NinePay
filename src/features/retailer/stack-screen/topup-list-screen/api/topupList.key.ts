import { TopupFilterData } from '../model/topupList.model';

/** Stable cache keys for online and manual top-up history. */
export const topupListKeys = {
    online: (userId: string | null, type: string) =>
        ['online_topup_history', userId, type] as const,
    manual: (
        userId: string | null,
        type: string,
        filterData: TopupFilterData,
    ) => ['recharge_request', userId, type, filterData] as const,
};
