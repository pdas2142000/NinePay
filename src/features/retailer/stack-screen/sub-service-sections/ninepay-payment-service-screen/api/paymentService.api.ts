import { makeRequest } from '@core/network/makeRequest';
import type { Employee } from '@store/payment-service/paymentService.types';

export type EmployeeDetailsQuery =
    | { mobileNumber: string }
    | { clientCode: string };

export const getEmployeeDetails = (
    params: EmployeeDetailsQuery,
): Promise<Employee> =>
    makeRequest<Employee>({
        service: 'wallet',
        method: 'get',
        url: '/api/v1/users/cmsninepay/clients/details',
        params,
    });
