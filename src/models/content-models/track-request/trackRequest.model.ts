type Sort = {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
};

type Pageable = {
    paged: boolean;
    pageSize: number;
    pageNumber: number;
    unpaged: boolean;
    offset: number;
    sort: Sort;
};

export type SupportTicket = {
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

export type SupportTicketListResponse = {
    totalElements: number;
    totalPages: number;
    pageable: Pageable;
    content: SupportTicket[];
};

export interface TrackRequestFilterData {
    category: string | null;
    startDate: string | null;
    endDate: string | null;
    status: string | null;
}

export interface TrackRequestFilterContentProps {
    setFilterData: React.Dispatch<React.SetStateAction<TrackRequestFilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
}

// export interface SupportTicketItem {
//     category: string;
//     createdAt: string;
//     displayId: string;
//     message: string;
//     status: string;
//     subCategory: string;
//     ticketId: string;
//     ticketRef: string;
//     updatedAt: string;
//     userId: string;
// }

// export interface SupportTicketListResponse {
//     data: SupportTicketItem[];
//     isLast: boolean;
//     totalPages: number;
//     pageSize: number;
//     currentPage: number;
//     totalElements: number;
// }

/**
 * single get request
 */
export interface TicketAttachment {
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

export interface SingleTicketDetailsResponse {
    ticketId: string;
    ticketRef: string;
    userId: string;
    displayId: string;
    category: string;
    subCategory: string;
    message: string;
    adminRemarks: string;
    status: string;
    attachments: TicketAttachment[];
    createdAt: string;
    updatedAt: string;
}
