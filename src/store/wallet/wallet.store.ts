import { create } from 'zustand';
import { WalletDetailsResponse } from './wallet.type';

type WalletState = {
    walletDetails: WalletDetailsResponse | null;
    setWalletDetails: (details: WalletDetailsResponse | null) => void;
    clearWalletDetails: () => void;
};

/** Stores the latest wallet summary shared by home, wallet, and profile screens. */
export const useWalletStore = create<WalletState>((set) => ({
    walletDetails: null,

    /** Updates the wallet summary only when the API returns a new object. */
    setWalletDetails: (walletDetails) => set((state) => (
        state.walletDetails === walletDetails ? state : { walletDetails }
    )),

    /** Clears wallet data when the user logs out or a session is reset. */
    clearWalletDetails: () => set({ walletDetails: null }),
}));
