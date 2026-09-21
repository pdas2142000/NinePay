import { useCallback, useState } from 'react';
import { useAuth } from '@store/auth-session/authSession.selector';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import { useToast } from '@store/toast/toast.selector';
import { useVerifyOtpMutation } from '../api/paymentService.query';
import { DENOMINATION_CONFIGS } from '../model/denomination.config';
import { replace } from '@navigation/navigationService';

const useVerificationViewModel = () => {
    const [otp, setOtp] = useState('');
    const { showToast } = useToast();
    const { userId } = useAuth();
    const { mutateAsync: verifyOtpMutation, isPending: isVerifying } =
        useVerifyOtpMutation();
    const canVerify = /^\d{6}$/.test(otp);
    const onChangeOtp = useCallback((value: string) => {
        setOtp(value.replace(/\D/g, '').slice(0, 6));
    }, []);

    const ClearStore = usePaymentServiceStore((state) => state.reset);

    const onVerify = useCallback(async () => {
        const state = usePaymentServiceStore.getState();
        if (
            !canVerify ||
            state.step !== 4 ||
            !state.review ||
            !state.verification?.requestId
        ) {
            return;
        }

        const clientId =
            state.review.employee.clientId || state.verification.clientId;
        if (!clientId || !userId) {
            showToast(
                'error',
                'Your session or employee details are missing. Please try again.',
            );
            return;
        }

        if (!state.location?.fullAddress) {
            showToast(
                'error',
                'Current location is required. Please go back to Employee Details and allow location access.',
            );
            return;
        }

        const denominationJson = Object.fromEntries(
            DENOMINATION_CONFIGS.map(({ value }) => [String(value), 0]),
        ) as Record<string, number>;

        state.review.denominations.forEach(({ value, count }) => {
            denominationJson[String(value)] = count;
        });

        try {
            const response = await verifyOtpMutation({
                clientId,
                retailerId: userId,
                otp,
                requestId: state.verification.requestId,
                cashAmount: state.review.depositAmount,
                denominationJson,
                location: state.location.fullAddress,
            });

            const trackDetailsId =
                response?.cmsTxnId ?? state.verification.requestId;

            replace('ThankYouScreen', {
                title: 'Payment is Pending',
                subtext:
                    'Your payment is being processed. We’ll update you once the transaction is completed.',
                buttonName: 'Track Status',
                type: 'payment-service',
                onNavigate: () => {
                    replace('TrackDetailsScreen', {
                        id: trackDetailsId,
                        type: 'PAYMENT_REQUEST',
                        backToProfile: true,
                    });
                },
            });
            ClearStore();
        } catch (error: unknown) {
            const message =
                error && typeof error === 'object' && 'message' in error
                    ? String(error.message)
                    : 'Unable to verify OTP. Please try again.';
            showToast('error', message);
        }
    }, [canVerify, otp, showToast, userId, verifyOtpMutation, ClearStore]);

    return { otp, onChangeOtp, canVerify, onVerify, isVerifying };
};

export default useVerificationViewModel;
