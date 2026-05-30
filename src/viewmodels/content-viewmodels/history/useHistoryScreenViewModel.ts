import useScrollHandler from '../../../hooks/useScrollHandler';

const useHistoryScreenViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return {
        scrollY,
        onScroll,
        scrollRef,
    };
};

export default useHistoryScreenViewModel;
