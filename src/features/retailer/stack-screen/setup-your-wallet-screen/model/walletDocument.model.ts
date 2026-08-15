/**Library */
import { Control } from 'react-hook-form';

/**Local Import */
import { WalletSetupRequestPayload } from './setupYourWallet.model';

export interface WalletDocumentBuilderItem {
    name: string;
    control: Control<any>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    size?: number;
    type?: string;
    isDataUpload?: boolean;
    isPeviewImage?: boolean;
    docType: string;
    isOptional?: boolean;
    isPreviewImage: boolean;
    isEnabled?: boolean;
}
export type SetUpWalletMutationParams = {
    payload: WalletSetupRequestPayload;
    userId: string | null;
};

export type useSetUpWalletDocumentsProps = {
    data: FormData;
    userId: string;
    walletSubmissionId: string;
};
