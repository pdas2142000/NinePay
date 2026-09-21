/**Libraries */
import { useCallback, useState } from 'react';
import { goBack } from '@navigation/navigationService';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import { useRoute, type RouteProp } from '@react-navigation/native';

/**Hooks */
import { useScrollHandler, useScrollToTopOnFocus } from '@hooks';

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
    const step = usePaymentServiceStore((state) => state.step);
    const [showExitModal, setShowExitModal] = useState(false);
    const onBack = useCallback(() => setShowExitModal(true), []);
    const onConfirmExit = () => {
        usePaymentServiceStore.getState().reset();
        setShowExitModal(false);
        goBack();
    };

    useScrollToTopOnFocus(scrollRef, false, step);

    /**Display */
    const screenName = {
        1: 'Employee Details',
        2: 'Set Denomination',
        3: 'Review',
        4: 'Verification',
    }[step];
    const serviceIcon = getSubServiceIcon({ subServiceCode });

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
    };
};

export default useNinepayPaymentServiceViewModel;
