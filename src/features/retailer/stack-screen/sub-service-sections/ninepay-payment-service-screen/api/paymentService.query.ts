/**Library */
import { useMutation } from '@tanstack/react-query';

/**Local Imports */
import {
    getEmployeeDetails,
    sendOtp,
    verifyOtp,
    type EmployeeDetailsQuery,
    type SendOtpRequest,
    type VerifyOtpRequest,
} from './paymentService.api';

export const useGetEmployeeDetailsMutation = () =>
    useMutation({
        mutationFn: (params: EmployeeDetailsQuery) =>
            getEmployeeDetails(params),
    });

export const useSendOtpMutation = () =>
    useMutation({
        mutationFn: (payload: SendOtpRequest) => sendOtp(payload),
    });

export const useVerifyOtpMutation = () =>
    useMutation({
        mutationFn: (payload: VerifyOtpRequest) => verifyOtp(payload),
    });
