import { useAuth } from '@context/auth-context/AuthContext';
import useScrollHandler from '@hooks/useScrollHandler';
import { useWalletHistory } from '../api/walletHistory.query';
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import ArrowUpIcon from '@svgs/arrow-up.svg';
import ArrowDownIcon from '@svgs/arrow-down.svg';
import { colors } from '../../../../../theme';
import { FilterData } from '@models/content-models/history/history.modal';
import { useState } from 'react';

const defaultFilterData: FilterData = {
    minAmount: null,
    maxAmount: null,
    startDate: null,
    endDate: null,
    txnStatus: null,
    txnType: null,
    txnId: null,
};

const useWalletHistoryViewmodel = () => {
    const [filterModal, setFilterModal] = useState<boolean>(false);
    const [filterData, setFilterData] = useState<FilterData>(defaultFilterData);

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
    } = useWalletHistory(userId ?? '',filterData);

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
    const clearFilter = () => {
        setFilterData(defaultFilterData);
    };

    /**
     * Filter config
     */
    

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
    };
};

export default useWalletHistoryViewmodel;
