import { useQuery } from '@tanstack/react-query';
import { PaymentStatusApi } from './paymentStatus.api';
import { PaymentStatusApiProps } from '../model/paymentStatus.model';
import { paymentStatusKeys } from './paymentStatus.key';

/**
 * Get term and condition pdf
 */
export const usePaymentStatus = ({
    userId,
    orderId,
}: PaymentStatusApiProps) => {
    return useQuery({
        queryKey: paymentStatusKeys.detail(userId, orderId),
        queryFn: () => PaymentStatusApi(userId, orderId),
    });
};
