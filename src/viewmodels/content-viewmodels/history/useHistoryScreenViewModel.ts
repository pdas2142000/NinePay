import { useState } from 'react';
import useScrollHandler from '../../../hooks/useScrollHandler';

const useHistoryScreenViewModel = () => {
    const [searchText, setSearchText] = useState<string>();
    console.log('object', searchText);

    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return {
        scrollY,
        onScroll,
        scrollRef,
        setSearchText,
    };
};

export default useHistoryScreenViewModel;
