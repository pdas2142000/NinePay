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
import type { BbpsBillerResponse } from '../model/bbpsBiller.model';

/**Navigation */
import { navigate } from '@navigation/navigationService';

type BbpsBillerRoute = RouteProp<ContentStackParamList, 'BbpsBillerScreen'>;

const useBbpsBillerViewModel = () => {
    const [searchText, setSearchText] = useState('');
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();
    const { subServiceId, displayName } = useRoute<BbpsBillerRoute>().params;
    const {
        data: billerPages,
        isLoading,
        isError,
        refetch,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useBillers(userId, subServiceId);

    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const billers = useMemo(
        () => billerPages?.pages.flatMap((page) => page.data) ?? [],
        [billerPages],
    );

    const filteredBillers = useMemo(() => {
        const normalizedSearch = searchText.trim().toLowerCase();

        if (!normalizedSearch) return billers;

        return billers.filter((biller) =>
            [biller.billerName, biller.billerAliasName].some((value) =>
                value.toLowerCase().includes(normalizedSearch),
            ),
        );
    }, [billers, searchText]);

    const clearSearch = useCallback(() => setSearchText(''), []);

    const handleBillerPress = useCallback(
        (biller: BbpsBillerResponse) => {
            navigate('BbpsFinalFormScreen', {
                biller,
                displayName,
            });
        },
        [displayName],
    );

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
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        handleBillerPress,
    };
};

export default useBbpsBillerViewModel;
