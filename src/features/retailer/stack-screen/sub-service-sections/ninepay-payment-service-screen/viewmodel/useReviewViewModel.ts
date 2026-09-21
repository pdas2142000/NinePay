import { useCallback, useMemo, useState } from 'react';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import { useToast } from '@store/toast/toast.selector';
import { useSendOtpMutation } from '../api/paymentService.query';
import { DENOMINATION_CONFIGS } from '../model/denomination.config';

const formatAmount = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

const useReviewViewModel = () => {
    const { showToast } = useToast();
    const [isSendingOtp, setIsSendingOtp] = useState(false);
    const { mutateAsync: sendPaymentOtp, isPending } = useSendOtpMutation();
    const review = usePaymentServiceStore((state) => state.review);

    const denominations = useMemo(
        () =>
            (review?.denominations ?? [])
                .filter((item) => item.count > 0)
                .sort((a, b) => b.value - a.value)
                .map(({ value, count }) => {
                    const config = DENOMINATION_CONFIGS.find(
                        (item) => item.value === value,
                    );
                    return {
                        value,
                        count,
                        label: config?.label ?? formatAmount(value),
                        Image: config?.Image,
                        isCoin: config?.isCoin ?? false,
                        formattedCount: count.toLocaleString('en-IN'),
                        formattedAmount: formatAmount(value * count),
                    };
                }),
        [review],
    );
    const totalCount = denominations.reduce((sum, item) => sum + item.count, 0);
    const onSendOtp = useCallback(async () => {
        const state = usePaymentServiceStore.getState();
        if (state.step !== 3 || !state.review) return;

        const clientId = state.review.employee.clientId;
        if (!clientId) {
            showToast('error', 'Employee details are missing a client ID.');
            return;
        }

        setIsSendingOtp(true);
        try {
            const response = await sendPaymentOtp({ clientId });
            usePaymentServiceStore.getState().setVerification({
                status: 'pending',
                ...response,
            });
            usePaymentServiceStore.getState().nextStep();
            showToast('success', response.message || 'OTP sent successfully.');
        } catch (error: unknown) {
            const message =
                error && typeof error === 'object' && 'message' in error
                    ? String(error.message)
                    : 'Unable to send OTP. Please try again.';
            showToast('error', message);
        } finally {
            setIsSendingOtp(false);
        }
    }, [sendPaymentOtp, showToast]);

    return {
        employee: review?.employee,
        denominations,
        formattedTotalCount: totalCount.toLocaleString('en-IN'),
        formattedTotalAmount: formatAmount(review?.total ?? 0),
        formattedDepositAmount: formatAmount(review?.depositAmount ?? 0),
        onSendOtp,
        isSendingOtp: isSendingOtp || isPending,
    };
};

export default useReviewViewModel;
