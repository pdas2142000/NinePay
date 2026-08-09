import { useQuery } from '@tanstack/react-query';
import { PaymentStatusApi } from './paymentStatus.service';
import { PaymentStatusApiProps } from '../model/paymentStatus.model';
import { queryKeys } from '@services/config/queryKeys';

/**
 * Get term and condition pdf
 */
export const usePaymentStatus = ({
    userId,
    orderId,
}: PaymentStatusApiProps) => {
    return useQuery({
        queryKey: queryKeys.paymentStatusKey(userId, orderId),
        queryFn: () => PaymentStatusApi(userId, orderId),
    });
};
