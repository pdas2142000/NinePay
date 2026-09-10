import { useCallback, useMemo } from 'react';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import { DENOMINATION_CONFIGS } from '../model/denomination.config';

const formatAmount = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

const useReviewViewModel = () => {
    const review = usePaymentServiceStore((state) => state.review);
    const denominations = useMemo(() => (review?.denominations ?? [])
        .filter((item) => item.count > 0)
        .sort((a, b) => b.value - a.value)
        .map(({ value, count }) => {
            const config = DENOMINATION_CONFIGS.find((item) => item.value === value);
            return {
                value,
                count,
                label: config?.label ?? formatAmount(value),
                Image: config?.Image,
                isCoin: config?.isCoin ?? false,
                formattedCount: count.toLocaleString('en-IN'),
                formattedAmount: formatAmount(value * count),
            };
        }), [review]);
    const totalCount = denominations.reduce((sum, item) => sum + item.count, 0);
    const onSendOtp = useCallback(() => {
        const state = usePaymentServiceStore.getState();
        if (state.step === 3 && state.review) state.nextStep();
    }, []);

    return {
        employee: review?.employee,
        denominations,
        formattedTotalCount: totalCount.toLocaleString('en-IN'),
        formattedTotalAmount: formatAmount(review?.total ?? 0),
        formattedDepositAmount: formatAmount(review?.depositAmount ?? 0),
        onSendOtp,
    };
};

export default useReviewViewModel;
