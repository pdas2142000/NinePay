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
        imei: string;
        app: string;
    };
    inputParams: BbpsFetchBillInputParam[];
}
