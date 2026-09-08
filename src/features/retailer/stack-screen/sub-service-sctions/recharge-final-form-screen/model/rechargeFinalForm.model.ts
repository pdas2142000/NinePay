export interface RechargeCreatePayload {
    serviceId: number | string;
    subServiceId: number | string;
    accountNumber: string;
    amount: number;
    operatorCode: string;
}

export interface RechargeCreateResponse {
    status: string;
    message: string;
    balance: number;
    live_id: string | null;
    your_request_id: string | null;
    response_id: string | null;
}
