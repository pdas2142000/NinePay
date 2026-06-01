import useScrollHandler from '../../../hooks/useScrollHandler';

const useHelpCenterViewModal = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    return {
        scrollY,
        onScroll,
        scrollRef,
    };
};

export default useHelpCenterViewModal;
