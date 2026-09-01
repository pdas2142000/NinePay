import type {
    BbpsBillAdditionalInfoItem,
    BbpsBillAmountOption,
    BbpsFetchBillInputParam,
} from '../../bbps-final-form-screen/model/bbpsFinalForm.model';

export interface BbpsBillPaymentDeviceDto {
    app: string;
    imei: string;
    initChannel: string;
    ip: string;
    os: string;
    mac: string;
}

export interface BbpsBillPaymentInfoDto {
    infoName: string;
    infoValue: string;
}

export interface BbpsBillPaymentAmountTagDto {
    name: string;
    value: string;
}

export interface BbpsBillPaymentRequestDto {
    requestId: string;
    billerId: string;
    userId: string;
    serviceId: string;
    subServiceId: string;
    customerMobile: string;
    customerEmail: string;
    device: BbpsBillPaymentDeviceDto;
    inputParams: BbpsFetchBillInputParam[];
    billerResponse: {
        amountOptions: BbpsBillAmountOption[];
        billAmount: string;
        billDate: string;
        billNumber: string;
        billPeriod: string;
        customerName: string;
        dueDate: string;
    };
    additionalInfo: BbpsBillAdditionalInfoItem[];
    billerAdhoc: boolean;
    amountPaise: number;
    customerConvenienceFee: number;
    ccf1Fee: number;
    currency: string;
    paymentMode: string;
    paymentChannel: string;
    paymentAccountInfo: string;
    remitterName: string;
    customerConsent: boolean;
    quickPay: boolean;
    splitPay: boolean;
    amountTags: BbpsBillPaymentAmountTagDto[];
    paymentInfo: BbpsBillPaymentInfoDto[];
}

export interface BbpsBillPaymentErrorInfoDto {
    errorCode: string;
    errorMessage: string;
    error: string;
}

export interface BbpsBillPaymentResponseDto {
    requestId: string;
    transactionRef: string;
    status: string;
    responseCode: string;
    responseReason: string;
    providerTxnRefId: string;
    approvalRefNumber: string;
    txnRespType: string;
    amountPaise: number;
    amountRupees: number;
    billNumber: string;
    customerName: string;
    dueDate: string;
    billDate: string;
    billPeriod: string;
    customerConvenienceFee: number;
    errorInfo: BbpsBillPaymentErrorInfoDto | null;
    inputParams: BbpsFetchBillInputParam[];
}
