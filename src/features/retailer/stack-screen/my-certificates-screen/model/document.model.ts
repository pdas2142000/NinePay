export interface DocumentInfo {
    id: number;
    name: string;
    type: 'image' | 'pdf';
    documentType: string;
    url: string;
    Icon: any;
}

export interface RetailerDocument {
    documentType: string;
    url: string;
}

export interface RetailerDocumentsResponse {
    documents: RetailerDocument[];
}
