/**Libraries */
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

    /**Display */
    const serviceIcon = getSubServiceIcon({ subServiceCode });

    /**Handlers */
    const onContinue = () => {
        showToast('info', 'The next payment step is not available yet.');
    };

    return {
        displayName,
        serviceIcon,
        scrollY,
        onScroll,
        scrollRef,
        onContinue,
    };
};

export default useNinepayPaymentServiceViewModel;
