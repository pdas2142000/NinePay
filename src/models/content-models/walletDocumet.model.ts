import { Control } from 'react-hook-form';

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
