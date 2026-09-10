import { useCallback, useState } from 'react';
import { navigationRef, replace } from '@navigation/navigationService';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';

const useVerificationViewModel = () => {
    const [otp, setOtp] = useState('');
    const canVerify = /^\d{6}$/.test(otp);
    const onChangeOtp = useCallback((value: string) => {
        setOtp(value.replace(/\D/g, '').slice(0, 6));
    }, []);
    const onDone = useCallback(() => {
        usePaymentServiceStore.getState().reset();
        if (navigationRef.isReady()) {
            navigationRef.resetRoot({
                index: 0,
                routes: [{ name: 'BottomNavigation', params: { screen: 'HomeScreen' } }],
            });
        }
    }, []);
    const onVerify = useCallback(() => {
        const { step, review } = usePaymentServiceStore.getState();
        if (!canVerify || step !== 4 || !review) return;

        // UI flow only until the payment OTP verification API is connected.
        replace('ThankYouScreen', {
            title: 'Thank you!',
            subtext: 'You have completed the deposit preview. OTP verification and payment processing are not available yet.',
            buttonName: 'Done',
            type: 'payment-service',
            onNavigate: onDone,
        });
    }, [canVerify, onDone]);

    return { otp, onChangeOtp, canVerify, onVerify };
};

export default useVerificationViewModel;
