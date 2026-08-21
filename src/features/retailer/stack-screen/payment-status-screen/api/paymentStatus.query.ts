/**Local Import */
import { usePgTransactionStatusQuery } from '@features/retailer/shared/api/retailerShared.query';
import { PaymentStatusApiProps } from '../model/paymentStatus.model';
import { paymentStatusKeys } from '@features/retailer/shared/api/retailerShared.key';

export const usePaymentStatus = ({
    userId,
    orderId,
    enabled = true,
}: PaymentStatusApiProps) => {
    return usePgTransactionStatusQuery(
        userId,
        orderId,
        paymentStatusKeys.detail(userId, orderId),
        enabled,
    );
};
