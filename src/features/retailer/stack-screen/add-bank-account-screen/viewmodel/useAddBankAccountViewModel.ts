/** Hooks */
import { useScrollHandler } from '@hooks';

const useAddBankAccountViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return {
        scrollY,
        onScroll,
        scrollRef,
    };
};

export default useAddBankAccountViewModel;
