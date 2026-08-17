/**Hooks */
import { usePullToRefresh, useScrollHandler } from '@hooks';

/**React Imports */
import { useCallback, useMemo, useState } from 'react';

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
    const [searchText, setSearchText] = useState('');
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

    const filteredBillers = useMemo(() => {
        const normalizedSearch = searchText.trim().toLowerCase();

        if (!normalizedSearch) return billers ?? [];

        return (billers ?? []).filter((biller) =>
            [biller.billerName, biller.billerAliasName].some((value) =>
                value.toLowerCase().includes(normalizedSearch),
            ),
        );
    }, [billers, searchText]);

    const clearSearch = useCallback(() => setSearchText(''), []);

    return {
        scrollY,
        onScroll,
        scrollRef,
        subServiceId,
        displayName,
        billers: filteredBillers,
        isLoading,
        isError,
        refreshing,
        onRefresh,
        searchText,
        setSearchText,
        clearSearch,
    };
};

export default useBbpsBillerViewModel;
