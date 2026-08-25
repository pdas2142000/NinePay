/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';

/**Types */
import type { DetailsHistoryScreenParams } from '../model/detailsHistory.model';
import { useScrollHandler } from '@hooks';

type DetailsHistoryRoute = RouteProp<
    { DetailsHistoryScreen: DetailsHistoryScreenParams },
    'DetailsHistoryScreen'
>;

const useDetailsHistoryViewModel = () => {
    const [searchText, setSearchText] = useState('');
    const [filterModal, setFilterModal] = useState(false);
    const { historyType, historyData = [] } =
        useRoute<DetailsHistoryRoute>().params;

    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const filteredHistoryData = useMemo(() => {
        const searchValue = searchText.trim().toLowerCase();

        if (!searchValue) return historyData;

        return historyData.filter((item) =>
            [
                item.billerName,
                item.serviceName,
                item.transactionId,
                item.referenceId,
                item.paymentMode,
                item.status,
            ].some((value) => value.toLowerCase().includes(searchValue)),
        );
    }, [historyData, searchText]);

    const clearSearch = useCallback(() => setSearchText(''), []);

    return {
        historyType,
        historyData: filteredHistoryData,
        searchText,
        setSearchText,
        clearSearch,
        filterModal,
        setFilterModal,
        scrollY,
        onScroll,
        scrollRef,
    };
};

export default useDetailsHistoryViewModel;
