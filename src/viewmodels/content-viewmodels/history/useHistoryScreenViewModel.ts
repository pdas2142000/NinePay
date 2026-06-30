/** React Imports */
import { useCallback, useState } from 'react';

/** Local Imports */
import useScrollHandler from '../../../hooks/useScrollHandler';
import {
    FilterData,
    HistoryType,
    ToggleOption,
} from '@models/content-models/history/history.modal';

/**Context */
import { useAuth } from '../../../context/auth-context/AuthContext';

/**Services */
import { useTransactionHistory } from '@services/content/history/history.query';

/**Hooks */
import { usePullToRefresh } from '@hooks/usePullToRefresh';

/**Liabary */
import { useFocusEffect } from '@react-navigation/native';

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
    const [selectedType, setSelectedType] = useState<HistoryType>('PAYIN');
    const [filterModal, setFilterModal] = useState<boolean>(false);
    const [filterData, setFilterData] = useState<FilterData>(defaultFilterData);
    const [modalType, setModalType] = useState<string | null>(null);
    const [selectedHistoryType, setSelectedHistoryType] =
        useState('TRANSACTIONS');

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
    } = useTransactionHistory({ userId, selectedType, filterData });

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
     * History Selection
     */
    const HistorySelectionData: { id: string; value: string }[] = [
        { id: 'TRANSACTIONS', value: 'Transactions' },
        { id: 'SERVICES', value: 'Services' },
    ];

    /**
     * Selected Value
     */
    const selectedValue = HistorySelectionData.find(
        (item) => item.id === selectedHistoryType,
    );

    /**
     * On Change
     * @param id
     */
    const onChange = (id: string) => {
        setSelectedHistoryType(id);
    };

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

    /**
     * Reset selectedType and selectedHistoryType on focus
     */
    useFocusEffect(
        useCallback(() => {
            setSelectedType('PAYIN');
            setSelectedHistoryType('TRANSACTIONS');
        }, []),
    );

    return {
        scrollY,
        onScroll,
        scrollRef,
        selectedType,
        setSelectedType,
        TabData,
        transactionHistoryData,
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
        HistorySelectionData,
        selectedValue,
        onChange,
        selectedHistoryType,
    };
};

export default useHistoryScreenViewModel;
