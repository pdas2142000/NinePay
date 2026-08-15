/**Library */
import { Control } from 'react-hook-form';
import { RouteProp } from '@react-navigation/native';

/**Local Import */
import { SupportTicketDetailsResponse } from '@features/retailer/shared/model/retailerShared.model';

export interface IssueDetailsFormValues {
    category: string;
    sub_category: string;
    description: string;
}

export interface CompleteSupportTicketProps {
    ticketId: string | null;
}

export interface DropdownItem {
    id: string;
    value: string;
}
export interface HelpCenterBuilderItem {
    name: any;
    parent: string;
    type: 'dropdown' | 'textarea';
    label: boolean;
    placeholder: boolean;
    control: Control<IssueDetailsFormValues>;
    Icon?: any;
    size?: number;
    options: DropdownItem[];
}

export interface IssueDetailsFormProps {
    setTicketId: React.Dispatch<React.SetStateAction<TicketIdState>>;
    issueFormRef: React.RefObject<(() => Promise<boolean>) | null>;
    setIsAttachmentDisabled: React.Dispatch<React.SetStateAction<boolean>>;
    singleTicketData?: SupportTicketDetailsResponse;
}

export interface HelpCenterAttachmentBuilderItem {
    name: any;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<IssueDetailsFormValues>;
    Icon?: any;
    size?: number;
    header: string;
    subHeader: string;
    headerIcon?: any;
    headerIconSize?: number | undefined;
}

export interface UploadFieldsProps {
    headerTitle: string;
    headerSubText: string;
    onPress: () => void;
    buttonText?: string;
    children: React.ReactNode;
    HeaderIcon?: any;
    HeaderIconSize?: number;
    showViewButton?: boolean;
    fieldValue?: any;
    onClear: () => void;
    showActionButtons: boolean;
    hideClearButton?: boolean;
    isUploaded?: boolean;
    progress?: number;
}

export type TicketPayload = {
    displayId: string | undefined;
    category: string;
    subcategory: string;
    message: string;
};

export type TicketCreateResponse = {
    ticketId: string;
    ticketRef: string;
    userId: string;
    displayId: string;
    category: string;
    subCategory: string;
    message: string;
    status: string;
    createdAt: string;
    updatedAt: string;
};

export interface CreateTicketMutationParams {
    userId: string | undefined;
    data: TicketPayload;
    Type?: boolean;
    UpdateTicketId?: string | null;
}

export interface AddAttachmentProps {
    data: FormData;
    id: string | null;
    type: string;
    onUploadProgress?: (progress: number) => void;
}

export interface TicketAttachmentResponse {
    attachmentId: string;
    ticketId: string;
    uploadedBy: string;
    fileType: string;
    originalFilename: string;
    mimeType: string;
    fileSizeBytes: number;
    sha256Checksum: string;
    uploadStatus: string;
    cdnUrl: string;
    createdAt: string;
    ticketStatus: string;
}

export interface TicketIdState {
    id: string | null;
    ref: string | null;
}

export interface AttachmentFormProps {
    ticketId: string | null;
    ticketRef: string | null;
    validateIssueForm: () => Promise<boolean>;
    scrollToIssueForm: () => void;
    draftId?: string | null;
}

type RootStackParamList = {
    HelpCenter: {
        ticketId?: string;
    };
};

export type HelpCenterRouteProp = RouteProp<RootStackParamList, 'HelpCenter'>;
