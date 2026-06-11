import { useState } from 'react';
import useScrollHandler from '../../../hooks/useScrollHandler';
import { HistoryType, ToggleOption } from '../../../models/content-models';
import { useAuth } from '../../../context/auth-context/AuthContext';
import { useTransactionHistory } from '../../../services/content/history/history.query';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

const useHistoryScreenViewModel = () => {
    const [selectedType, setSelectedType] = useState<HistoryType>('PAYIN');
    const [showModel, setShowModel] = useState<boolean>(false);

    const { userId } = useAuth();

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const {
        data: transactionHistoryData,
        isLoading: transactionHistoryLoading,
        refetch: refetchTransactionHistory,
    } = useTransactionHistory({ userId, selectedType });

    const { refreshing, onRefresh } = usePullToRefresh([
        refetchTransactionHistory,
    ]);

    console.log('transactionHistoryData', transactionHistoryData?.data);

    const TabData: ToggleOption<HistoryType>[] = [
        { label: 'Pay In', value: 'PAYIN' },
        { label: 'Pay Out', value: 'PAYOUT' },
    ];

    return {
        scrollY,
        onScroll,
        scrollRef,
        selectedType,
        setSelectedType,
        TabData,
        showModel,
        setShowModel,
        transactionHistoryData,
        transactionHistoryLoading,
        refreshing,
        onRefresh,
    };
};

export default useHistoryScreenViewModel;
