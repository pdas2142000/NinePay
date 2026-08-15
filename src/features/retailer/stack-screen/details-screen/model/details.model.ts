/**Local Import */
import { UserReviewResponse } from '@features/retailer/stack-screen/details-screen/model/documentReview.model';
import { WalletInfoResponse } from '@features/retailer/tab-screen/wallet-screen/model/wallet.model';

export type DetailsType = 'MY_DETAILS' | 'SHOP_DETAILS';
export interface DetailsToggleOption<T extends string> {
    label: string;
    value: T;
}

export interface PersonalDetailsProps {
    userResponseData?: UserReviewResponse;
}

export interface ShopDetailsProps {
    WalletInfo: WalletInfoResponse | undefined;
    openModal: (
        item: any | null,
        id: string | null,
        type?: string | null,
    ) => void;
    isPending: boolean;
    documentId: string | null;
}
