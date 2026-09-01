/**Hooks */
import { useScrollHandler } from '@hooks';

const useWithdrawMoneyOfflineViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return {
        scrollY,
        onScroll,
        scrollRef,
    };
};

export default useWithdrawMoneyOfflineViewModel;
