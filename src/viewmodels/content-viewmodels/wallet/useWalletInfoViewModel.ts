import { useAuth } from '../../../context/auth-context/AuthContext';
import useScrollToTopOnFocus from '../../../hooks/useScrollToTopOnFocus';
import { useWalletStatus } from '../../../services/content/home-service/home.query';
import useScrollHandler from '../../../hooks/useScrollHandler';
import combineLoading from '../../../utils/combineLoading';
import { useEffect } from 'react';
import { useWallet } from '../../../context/wallet-context/WalletContext';

const useWalletInfoViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const { setWalletDetails, walletDetails } = useWallet();

    const isWalletApproved = walletDetails?.walletUserStatus === 'APPROVED';

    useScrollToTopOnFocus(scrollRef);

    const { extractUserData } = useAuth();

    const userId = extractUserData()?.['custom:user_id'] || '';
    const {
        data: walletStatusData,
        refetch: refreshWalletStatus,
        isLoading: walletLoading,
    } = useWalletStatus(userId);

    const WalletLoading = combineLoading(walletLoading);

    useEffect(() => {
        if (walletStatusData) {
            setWalletDetails(walletStatusData);
        }
    }, [walletStatusData, setWalletDetails]);

    return {
        scrollRef,
        WalletLoading,
        scrollY,
        onScroll,
        refreshWalletStatus,
        walletDetails,
        isWalletApproved
    };
};

export default useWalletInfoViewModel;
