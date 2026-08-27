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
    billerName?: string;
    billerAliasName?: string;
    billerCategory?: string;
    billerStatus?: string;
    billerAdhoc?: string | boolean | null;
    billerFetchRequiremet?: string;
    billerPaymentExactness?: string;
    billerAmountOptions?: string;
    supportPendingStatus?: string | boolean | null;
    supportDeemed?: string | boolean | null;
    billerTimeout?: string | null;
    interchangeFeeCCF1?: BbpsInterchangeFee | null;
    billerInputParams?: {
        paramsList?: BbpsInputParam[];
    };
    billerPaymentModes?: {
        paymentModeList?: BbpsPaymentMode[];
    };
    billerPaymentChannels?: {
        paymentChannelList?: BbpsPaymentChannel[];
    };
}

export interface BbpsInterchangeFee {
    feeCode?: string | null;
    feeDirection?: string | null;
    flatFee?: string | null;
    percentFee?: string | null;
    feeMinAmt?: string | null;
    feeMaxAmt?: string | null;
}

export interface BbpsPaymentMode {
    maxAmount: string;
    minAmount: string;
    paymentModeName: string;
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
    userId: string;
    billerId: string;
    subServiceId: number | string;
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
    errorCode: string | null;
    errorMessage: string | null;
    error: string | null;
}

export interface BbpsFetchedBill {
    amountOptions: BbpsBillAmountOptions | null;
    billAmount: string;
    billDate: string | null;
    billNumber: string | null;
    billPeriod: string | null;
    customerName: string | null;
    dueDate: string | null;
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
