import { makeRequest } from '@core/network/makeRequest';
import type { Employee } from '@store/payment-service/paymentService.types';

export type EmployeeDetailsQuery =
    | { mobileNumber: string }
    | { clientCode: string };

export type SendOtpRequest = {
    clientId: string;
};

export type SendOtpResponse = {
    clientId: string;
    clientCode: string;
    mobileNumber: string;
    requestId: string;
    message: string;
};

export type VerifyOtpRequest = {
    clientId: string;
    retailerId: string;
    otp: string;
    requestId: string;
    cashAmount: number;
    denominationJson: Record<string, number>;
    location: string;
};

export type VerifyOtpResponse = {
    message?: string;
    cmsTxnId?: string;
};

export const getEmployeeDetails = (
    params: EmployeeDetailsQuery,
): Promise<Employee> =>
    makeRequest<Employee>({
        service: 'wallet',
        method: 'get',
        url: '/api/v1/users/cmsninepay/clients/details',
        params,
    });

export const sendOtp = (payload: SendOtpRequest): Promise<SendOtpResponse> =>
    makeRequest<SendOtpResponse>({
        service: 'wallet',
        method: 'post',
        url: '/api/v1/users/cmsninepay/cash-collections/send-otp',
        data: payload,
    });

export const verifyOtp = (
    payload: VerifyOtpRequest,
): Promise<VerifyOtpResponse> =>
    makeRequest<VerifyOtpResponse>({
        service: 'wallet',
        method: 'post',
        url: '/api/v1/users/cmsninepay/cash-collections/verify-otp',
        data: payload,
    });
