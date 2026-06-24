import useScrollHandler from '@hooks/useScrollHandler';

const useNotification = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    return {
        scrollY,
        onScroll,
        scrollRef,
    };
};

export default useNotification;
