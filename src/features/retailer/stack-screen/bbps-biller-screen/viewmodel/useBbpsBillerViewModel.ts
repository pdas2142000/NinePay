/**Hooks */
import { usePullToRefresh, useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Local Imports */
import { useBillers } from '../api/bbpsBiller.query';

type BbpsBillerRoute = RouteProp<ContentStackParamList, 'BbpsBillerScreen'>;

const useBbpsBillerViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();
    const { subServiceId, displayName } = useRoute<BbpsBillerRoute>().params;
    const {
        data: billers,
        isLoading,
        isError,
        refetch,
    } = useBillers(userId, subServiceId);
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    return {
        scrollY,
        onScroll,
        scrollRef,
        subServiceId,
        displayName,
        billers,
        isLoading,
        isError,
        refreshing,
        onRefresh,
    };
};

export default useBbpsBillerViewModel;
