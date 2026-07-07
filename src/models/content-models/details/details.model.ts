import {
    DocumentDataType,
    UserReviewResponse,
} from '@models/auth-models/documentReview.model';
import { WalletInfoResponse } from '../wallet/wallet.model';

export type DetailsType = 'MY_DETAILS' | 'SHOP_DETAILS';
export interface DetailsToggleOption<T extends string> {
    label: string;
    value: T;
}

export interface PersonalDetailsProps {
    userResponseData?: UserReviewResponse;
    isPending: boolean;
    openModal: (item: DocumentDataType | null, id: string | null) => void;
    extractArratDocument: any;
    documentId: string | null;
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
