export interface BbpsBillerMetadataResponse {
    id: number | string;
    billerId: number | string;
    providerBillerId: string;
    apiCode: string;
    metadataVersion: number;
    jsonData: BbpsMetadataJsonData;
    current: boolean;
    changed: boolean | null;
    syncedAt: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
}

export interface BbpsMetadataJsonData {
    biller?: BbpsMetadataBiller[];
    errorInfo?: unknown;
    requestId?: string;
    responseCode?: string;
}

export interface BbpsMetadataBiller {
    billerId: string;
    billerInputParams?: {
        paramsList?: BbpsInputParam[];
    };
    billerPaymentChannels?: {
        paymentChannelList?: BbpsPaymentChannel[];
    };
}

export interface BbpsPaymentChannel {
    maxAmount: string;
    minAmount: string;
    paymentChannelName: string;
}

export interface BbpsInputParam {
    regEx: string | null;
    values: unknown;
    dataType: string | null;
    maxLength: string | null;
    minLength: string | null;
    paramName: string;
    isOptional: string | boolean | null;
    visibility: string | boolean | null;
}

export type BbpsDynamicFormValues = Record<string, string>;

export interface BbpsFetchBillInputParam {
    paramName: string;
    paramValue: string;
}

export interface BbpsFetchBillPayload {
    billerId: string;
    customerMobile: string;
    device: {
        initChannel: string;
        ip: string;
        os: string;
        imei?: string;
        app: string;
    };
    inputParams: BbpsFetchBillInputParam[];
}

export interface BbpsFetchBillResponse {
    requestId: string;
    responseCode: string;
    errorInfo: BbpsFetchBillErrorInfo | null;
    inputParams: {
        input: BbpsFetchBillInputParam[];
    };
    billerResponse: BbpsFetchedBill | null;
    additionalInfo: BbpsBillAdditionalInfo | null;
}

export interface BbpsFetchBillErrorInfo {
    errorCode: string;
    errorMessage: string;
    error: string;
}

export interface BbpsFetchedBill {
    amountOptions: BbpsBillAmountOptions | null;
    billAmount: string;
    billDate: string;
    billNumber: string;
    billPeriod: string;
    customerName: string;
    dueDate: string;
}

export interface BbpsBillAmountOptions {
    option: BbpsBillAmountOption[];
}

export interface BbpsBillAmountOption {
    amountName: string;
    amountValue: string;
}

export interface BbpsBillAdditionalInfo {
    info: BbpsBillAdditionalInfoItem[];
}

export interface BbpsBillAdditionalInfoItem {
    infoName: string;
    infoValue: string;
}
