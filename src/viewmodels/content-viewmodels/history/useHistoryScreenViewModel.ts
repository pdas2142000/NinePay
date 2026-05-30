import { useState } from 'react';
import useScrollHandler from '../../../hooks/useScrollHandler';

const useHistoryScreenViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [selectedType, setSelectedType] = useState<'payin' | 'payout'>(
        'payin',
    );

    return {
        scrollY,
        onScroll,
        scrollRef,
        selectedType,
        setSelectedType,
    };
};

export default useHistoryScreenViewModel;
