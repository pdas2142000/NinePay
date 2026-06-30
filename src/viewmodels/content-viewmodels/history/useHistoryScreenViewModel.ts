/** React Imports */
import { useState } from 'react';
import useScrollHandler from '../../../hooks/useScrollHandler';
import {
    FilterData,
    HistoryType,
    ToggleOption,
} from '@models/content-models/history/history.modal';
import { useAuth } from '../../../context/auth-context/AuthContext';
import { useTransactionHistory } from '../../../services/content/history/history.query';
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import { useScreenFocus } from '@hooks/useScreenFocus';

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

    console.log('object', filterData);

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

        /**
         * Clear all filters
         */
        // setFilterData((prev) => ({
        //     ...prev,
        //     minAmount: null,
        //     maxAmount: null,
        //     startDate: null,
        //     endDate: null,
        //     txnStatus: null,
        //     txnType: null,
        //     txnId: null,
        // }));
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
    useScreenFocus(() => {
        setSelectedType('PAYIN');
        setSelectedHistoryType('TRANSACTIONS');
    });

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
