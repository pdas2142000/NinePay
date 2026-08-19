/**Hooks */
import { useScrollHandler } from '@hooks';

const useSingleServiceViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return {
        scrollY,
        onScroll,
        scrollRef,
    };
};

export default useSingleServiceViewModel;
