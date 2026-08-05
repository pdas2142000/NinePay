/**React Imports */
import { useWallet } from '@context/wallet-context/WalletContext';
import { useCallback, useState } from 'react';

/**Main Export */
const useWalletViewModel = () => {
    const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);
    const { walletDetails } = useWallet();

    const handleToggleBalance = useCallback(() => {
        setIsBalanceVisible((prev) => !prev);
    }, []);

    return {
        isBalanceVisible,
        handleToggleBalance,
        walletDetails
    };
};

export default useWalletViewModel;
