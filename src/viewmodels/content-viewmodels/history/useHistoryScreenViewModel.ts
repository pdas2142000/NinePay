/** React Imports */
import { useState } from 'react';

/** Local Imports */
import useScrollHandler from '../../../hooks/useScrollHandler';
import {
    FilterData,
    HistoryType,
    ToggleOption,
} from '@models/content-models/history/history.modal';
import { colors } from '../../../theme';

/**Context */
import { useAuth } from '../../../context/auth-context/AuthContext';

/**Services */
import { useTransactionHistory } from '@services/content/history/history.query';

/**Hooks */
import { usePullToRefresh } from '@hooks/usePullToRefresh';

/**
 * Icon
 */
import ArrowUpIcon from '@svgs/arrow-up.svg';
import PendingIcon from '@svgs/pending.svg';
import ArrowDownIcon from '@svgs/arrow-down.svg';

const defaultFilterData: FilterData = {
    minAmount: null,
    maxAmount: null,
    startDate: null,
    endDate: null,
    txnStatus: null,
    txnType: null,
    txnId: null,
};

const useHistoryScreenViewModel = () => {
    const [filterModal, setFilterModal] = useState<boolean>(false);
    const [filterData, setFilterData] = useState<FilterData>(defaultFilterData);
    const [modalType, setModalType] = useState<string | null>(null);

    const { userId } = useAuth();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**
     * Transaction History
     */
    const {
        data: transactionHistoryData,
        isLoading: transactionHistoryLoading,
        refetch: refetchTransactionHistory,
        isError: transactionHistoryError,
    } = useTransactionHistory({ userId, filterData });

    const updatedTransactionHistory = transactionHistoryData?.data
        ?.filter(({ txnStatus }) => !['FAILED', 'REJECTED'].includes(txnStatus))
        .map((item) => ({
            ...item,
            Icon:
                item.txnStatus === 'PENDING'
                    ? PendingIcon
                    : item.txnType === 'CREDIT'
                    ? ArrowDownIcon
                    : ArrowUpIcon,
            size: item.txnStatus === 'PENDING' ? 20 : 25,
            color:
                item.txnStatus === 'PENDING'
                    ? colors.np_orange
                    : item.txnType === 'CREDIT'
                    ? colors.np_green
                    : colors.np_error,
        }));

    console.log('updatedTransactionHistory', updatedTransactionHistory);

    /**
     * Pull to Refresh
     */
    const { refreshing, onRefresh } = usePullToRefresh([
        refetchTransactionHistory,
    ]);

    /**
     * Tab Data
     */
    const TabData: ToggleOption<HistoryType>[] = [
        { label: 'Pay In', value: 'PAYIN' },
        { label: 'Pay Out', value: 'PAYOUT' },
    ];

    /**
     * Modal Open
     */
    const modalOpen = (type: string) => {
        setFilterModal(true);
        setModalType(type);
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

    return {
        scrollY,
        onScroll,
        scrollRef,
        TabData,
        updatedTransactionHistory,
        transactionHistoryLoading,
        refreshing,
        onRefresh,
        filterModal,
        setFilterModal,
        setFilterData,
        filterData,
        modalOpen,
        hasActiveFilter,
        clearFilter,
        isError: transactionHistoryError,
        modalType,
    };
};

export default useHistoryScreenViewModel;
