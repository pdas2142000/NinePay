export interface DocumentInfo {
    id: number;
    name: string;
    type: 'image' | 'pdf';
    documentType: 'MERCHANT_CERTIFICATE' | 'ID_CARD';
    url: string;
    Icon: any;
}
