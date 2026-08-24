import type { BbpsServiceHistoryItem } from '@features/retailer/tab-screen/history-screen/helper';

/** Supported service categories for the shared history details screen. */
export type DetailsHistoryType = 'AEPS' | 'DMT' | 'BBPS';

/** Route data required to render service-specific history details. */
export interface DetailsHistoryScreenParams {
    historyType: DetailsHistoryType;
    historyData?: BbpsServiceHistoryItem[];
}
