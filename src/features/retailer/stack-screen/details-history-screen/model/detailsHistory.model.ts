/** Supported service categories for the shared history details screen. */
export type DetailsHistoryType = 'AEPS' | 'DMT' | 'BBPS';

/** Route data required to render service-specific history details. */
export interface DetailsHistoryScreenParams {
    historyType: DetailsHistoryType;
    title: string;
    description: string;
}
