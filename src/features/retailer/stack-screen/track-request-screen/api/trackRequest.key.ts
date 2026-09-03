/**Local Import */
import {
    RequestTabType,
    TrackRequestFilterData,
} from '../model/trackRequestFilter.model';

export const trackRequestKeys = {
    list: (
        userId: string,
        filterData?: TrackRequestFilterData,
        activeToggle?: RequestTabType,
    ) => ['track_request', userId, filterData, activeToggle === 'SUPPORT'] as const,
    base: (userId: string) => ['track_request', userId] as const,
    single: (ticketId: string) => ['single_track_request', ticketId] as const,
    singleRecharge: (rechargeId: string) =>
        ['single_recharge_request', rechargeId] as const,
    attachment: (ticketId: string) => ['attachment', ticketId] as const,
    rechargeList: (
        userId: string,
        filterData?: TrackRequestFilterData,
        activeToggle?: RequestTabType,
    ) => ['track_recharge_request', userId, filterData, activeToggle === 'RECHARGE'] as const,
    rechargeBase: (userId: string) => ['track_recharge_request', userId] as const,
    withdrawList: (
        userId: string,
        filterData?: TrackRequestFilterData,
        activeToggle?: RequestTabType,
    ) => ['track_withdraw_request', userId, filterData, activeToggle === 'WITHDRAW'] as const,
    withdrawBase: (userId: string) => ['track_withdraw_request', userId] as const,
    withdrawFiltered: (userId: string, search: string, filters: unknown) =>
        [...trackRequestKeys.withdrawBase(userId), search, filters] as const,
};
