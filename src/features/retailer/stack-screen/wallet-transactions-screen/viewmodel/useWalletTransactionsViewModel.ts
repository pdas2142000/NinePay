/**React Imports */
import { useCallback, useState } from 'react';

/**Local Import */
import { useWalletTransactions } from '../api/walletTransactions.query';
import { FilterData } from '../model/historyFilter.model';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import { usePullToRefresh, useScrollHandler } from '@hooks';

/**Icons */
import ArrowUpIcon from '@svgs/arrow-up.svg';
import ArrowDownIcon from '@svgs/arrow-down.svg';

/**Styles */
import { colors } from '@theme';

const createDefaultFilterData = (): FilterData => ({
    minAmount: null,
    maxAmount: null,
    startDate: null,
    endDate: null,
    txnStatus: null,
    txnType: null,
});

const useWalletTransactionsViewModel = () => {
    const [searchText, setSearchText] = useState('');
    const [filterModal, setFilterModal] = useState<boolean>(false);
    const [filterData, setFilterData] = useState<FilterData>(
        createDefaultFilterData,
    );

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();
    const {
        data: transactionHistoryData,
        isLoading: transactionHistoryLoading,
        refetch: refetchTransactionHistory,
        isError: transactionHistoryError,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useWalletTransactions(userId ?? '', searchText.trim(), filterData);

    /**
     * Pull to Refresh
     */
    const { refreshing, onRefresh } = usePullToRefresh([
        refetchTransactionHistory,
    ]);

    const transactionList =
        transactionHistoryData?.pages.flatMap((page) => page.data) ?? [];

    const updatedTransactionHistory = transactionList.map((item) => ({
        ...item,
        Icon: item.txnType === 'CREDIT' ? ArrowDownIcon : ArrowUpIcon,
        size: 25,
        color: item.txnType === 'CREDIT' ? colors.np_green : colors.np_error,
    }));

    const modalOpen = () => {
        setFilterModal(true);
    };

    const hasActiveFilter = Object.values(filterData).some(
        (value) => value !== null && value !== '',
    );

    /**
     * Clear all filters
     */
    const clearFilter = useCallback(() => {
        setFilterData(createDefaultFilterData());
        setFilterModal(false);
    }, []);
    const clearSearch = useCallback(() => setSearchText(''), []);

    return {
        scrollY,
        onScroll,
        scrollRef,
        transactionHistoryLoading,
        transactionHistoryError,
        refreshing,
        onRefresh,
        updatedTransactionHistory,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,

        modalOpen,
        hasActiveFilter,
        clearFilter,
        filterModal,
        setFilterModal,
        filterData,
        setFilterData,
        searchText,
        setSearchText,
        clearSearch,
    };
};

export default useWalletTransactionsViewModel;
