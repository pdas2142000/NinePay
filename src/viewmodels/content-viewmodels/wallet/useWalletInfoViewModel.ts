import { useAuth } from '../../../context/auth-context/AuthContext';
import useScrollToTopOnFocus from '../../../hooks/useScrollToTopOnFocus';
import { useWalletStatus } from '../../../services/content/home-service/home.query';
import useScrollHandler from '../../../hooks/useScrollHandler';
import combineLoading from '../../../utils/combineLoading';

const useWalletInfoViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    useScrollToTopOnFocus(scrollRef);

    const { extractUserData } = useAuth();

    const userId = extractUserData()?.['custom:user_id'] || '';
    const {
        data: walletStatusData,
        refetch: refreshWalletStatus,
        isLoading: walletLoading,
    } = useWalletStatus(userId);

    const WalletLoading = combineLoading(walletLoading);

    return {
        scrollRef,
        WalletLoading,
        walletStatusData,
        scrollY,
        onScroll,
        refreshWalletStatus,
    };
};

export default useWalletInfoViewModel;
