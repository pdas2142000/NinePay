/**Libraries */
import { useCallback, useState } from 'react';
import { goBack } from '@navigation/navigationService';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import {
    useFocusEffect,
    useRoute,
    type RouteProp,
} from '@react-navigation/native';

/**Hooks */
import { useScrollHandler, useScrollToTopOnFocus } from '@hooks';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';

/**Helpers */
import { getSubServiceIcon } from '@features/retailer/tab-screen/home-screen/helper/subServiceIcons';
import {
    getCurrentAddress,
    getCurrentLocation,
    requestLocationPermission,
} from '@core/media/location.service';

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
    const setLocation = usePaymentServiceStore((state) => state.setLocation);
    const [showExitModal, setShowExitModal] = useState(false);
    const onBack = useCallback(() => setShowExitModal(true), []);
    const onConfirmExit = () => {
        usePaymentServiceStore.getState().reset();
        setShowExitModal(false);
        goBack();
    };

    useScrollToTopOnFocus(scrollRef, false, step);

    useFocusEffect(
        useCallback(() => {
            if (step !== 1) return;

            let isActive = true;
            const saveCurrentLocation = async () => {
                try {
                    const hasPermission = await requestLocationPermission();
                    if (!hasPermission) return;

                    const currentLocation = await getCurrentLocation();
                    if (!currentLocation) return;

                    const fullAddress = await getCurrentAddress(
                        currentLocation.latitude,
                        currentLocation.longitude,
                    );
                    if (isActive && fullAddress) {
                        setLocation({ ...currentLocation, fullAddress });
                    }
                } catch {
                    // Verification remains unavailable until a location is captured.
                }
            };

            saveCurrentLocation();
            return () => {
                isActive = false;
            };
        }, [setLocation, step]),
    );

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
