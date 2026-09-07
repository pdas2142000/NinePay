import { useMemo } from 'react';
import { resolveAllServices } from '../../home-screen/helper/serviceFallback';

/**Hooks */
import { usePullToRefresh, useScrollHandler } from '@hooks';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Queries */
import { useServiceCatalog } from '@features/retailer/shared/api/retailerShared.query';

/**
 * Owns the scroll state for the Services tab. Keeping it in a viewmodel makes
 * the screen ready for future service-list data without mixing logic into UI.
 */
const useServicesViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();
    const {
        data: catalog,
        isLoading,
        isError,
        refetch,
    } = useServiceCatalog(userId);
    const services = useMemo(
        () => resolveAllServices(catalog, isError),
        [catalog, isError],
    );
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    /** Values consumed by the Services screen's ContentLayout. */
    return {
        /** Animated scroll position used by the shared screen header. */
        scrollY,
        /** Scroll event handler passed to ContentLayout. */
        onScroll,
        /** Ref attached to the screen's scroll container. */
        scrollRef,
        services,
        isLoading,
        refreshing,
        onRefresh,
    };
};

export default useServicesViewModel;
