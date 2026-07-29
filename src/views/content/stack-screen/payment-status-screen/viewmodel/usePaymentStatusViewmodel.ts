import useScrollHandler from '@hooks/useScrollHandler';

const usePaymentStatusViewmodel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    return { scrollY, onScroll, scrollRef };
};

export default usePaymentStatusViewmodel;
