/**Libraries */
import { useCallback, useState } from 'react';
import { goBack } from '@navigation/navigationService';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import { useRoute, type RouteProp } from '@react-navigation/native';

/**Hooks */
import { useScrollHandler } from '@hooks';
import { useToast } from '@store/toast/toast.selector';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';

/**Helpers */
import { getSubServiceIcon } from '@features/retailer/tab-screen/home-screen/helper/subServiceIcons';

const useNinepayPaymentServiceViewModel = () => {
    /**Route */
    const { params } =
        useRoute<
            RouteProp<ContentStackParamList, 'NinepayPaymentServiceScreen'>
        >();
    const { displayName, subServiceCode } = params;

    /**Hooks */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { showToast } = useToast();
    const step = usePaymentServiceStore((state) => state.step);
    const [showExitModal, setShowExitModal] = useState(false);
    const onBack = useCallback(() => setShowExitModal(true), []);
    const onConfirmExit = () => {
        usePaymentServiceStore.getState().reset();
        setShowExitModal(false);
        goBack();
    };

    /**Display */
    const screenName = {
        1: 'Employee Details',
        2: 'Set Denomination',
        3: 'Review',
        4: 'Verification',
    }[step];
    const serviceIcon = getSubServiceIcon({ subServiceCode });

    /**Handlers */
    const onContinue = () => {
        const store = usePaymentServiceStore.getState();
        store.nextStep();
        if (usePaymentServiceStore.getState().step === store.step) {
            showToast(
                'info',
                store.step === 1
                    ? 'Get employee details before continuing.'
                    : 'Enter a valid denomination total before continuing.',
            );
        } else {
            scrollRef.current?.scrollTo({ y: 0, animated: false });
        }
    };

    return {
        screenName,
        step,
        showExitModal,
        setShowExitModal,
        onBack,
        onConfirmExit,
        displayName,
        serviceIcon,
        scrollY,
        onScroll,
        scrollRef,
        onContinue,
    };
};

export default useNinepayPaymentServiceViewModel;
