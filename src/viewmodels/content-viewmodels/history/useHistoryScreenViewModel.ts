/** React Imports */
import { useCallback, useState } from 'react';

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

/**Liabary */
import { useFocusEffect } from '@react-navigation/native';

/**
 * Icon
 */
import ArrowUpIcon from '@svgs/arrow-up.svg';
import PendingIcon from '@svgs/pending.svg';
import FailedIcon from '@svgs/circle-cross.svg';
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
    const [selectedType, setSelectedType] = useState<HistoryType>('PAYIN');
    const [filterModal, setFilterModal] = useState<boolean>(false);
    const [filterData, setFilterData] = useState<FilterData>(defaultFilterData);
    const [modalType, setModalType] = useState<string | null>(null);

    const { userId } = useAuth();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const [selectedHistoryType, setSelectedHistoryType] = useState<
        'TRANSACTIONS' | 'SERVICES'
    >('TRANSACTIONS');

    /**
     * Transaction History
     */
    const {
        data: transactionHistoryData,
        isLoading: transactionHistoryLoading,
        refetch: refetchTransactionHistory,
        isError: transactionHistoryError,
    } = useTransactionHistory({ userId, selectedType, filterData });

    const updatedTransactionHistory = transactionHistoryData?.data?.map(
        (item) => ({
            ...item,
            Icon:
                item.txnStatus === 'FAILED'
                    ? FailedIcon
                    : item.txnStatus === 'REJECTED'
                    ? FailedIcon
                    : item.txnStatus === 'PENDING'
                    ? PendingIcon
                    : item.txnStatus === 'SUCCESS' && item.txnType === 'CREDIT'
                    ? ArrowDownIcon
                    : item.txnStatus === 'SUCCESS' && item.txnType === 'DEBIT'
                    ? ArrowUpIcon
                    : null,
            size:
                item.txnStatus === 'FAILED'
                    ? 22
                    : item.txnStatus === 'REJECTED'
                    ? 22
                    : item.txnStatus === 'PENDING'
                    ? 20
                    : item.txnType === 'CREDIT'
                    ? 25
                    : item.txnType === 'DEBIT'
                    ? 25
                    : null,
            color:
                item.txnStatus === 'FAILED'
                    ? colors.np_error
                    : item.txnStatus === 'REJECTED'
                    ? colors.np_error
                    : item.txnStatus === 'PENDING'
                    ? colors.np_orange
                    : item.txnStatus === 'SUCCESS' && item.txnType === 'CREDIT'
                    ? colors.np_green
                    : item.txnStatus === 'SUCCESS' && item.txnType === 'DEBIT'
                    ? colors.np_error
                    : null,
        }),
    );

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
    const onChange = (id: any) => {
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
        HistorySelectionData,
        selectedValue,
        onChange,
        selectedHistoryType,
    };
};

export default useHistoryScreenViewModel;
