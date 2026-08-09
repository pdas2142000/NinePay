import { useShallow } from 'zustand/shallow';
import { useWalletStore } from './wallet.store';

/** Selects wallet data and mutation actions required by wallet-aware screens. */
export const useWallet = () =>
    useWalletStore(useShallow((state) => ({
        walletDetails: state.walletDetails,
        setWalletDetails: state.setWalletDetails,
        clearWalletDetails: state.clearWalletDetails,
    })));
