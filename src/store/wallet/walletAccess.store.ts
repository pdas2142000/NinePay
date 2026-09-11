import { create } from 'zustand';
import { useWalletStore } from './wallet.store';
import type { WalletDetailsResponse } from './wallet.type';

/** Zero and negative available balances both require a top-up. */
export const needsWalletTopUp = (wallet: WalletDetailsResponse | null) =>
    wallet?.payInWalletStatus === 'ACTIVE' && wallet.payInAvailableBalance <= 0;

type WalletAccessState = {
    isBlockedModalVisible: boolean;
    checkWalletAccess: () => boolean;
    closeModal: () => void;
};

/** Call before a wallet-dependent action; false means the action must stop. */
export const useWalletAccessStore = create<WalletAccessState>((set) => ({
    isBlockedModalVisible: false,
    checkWalletAccess: () => {
        const wallet = useWalletStore.getState().walletDetails;
        const isBlocked =
            wallet?.payInWalletStatus !== 'ACTIVE' || needsWalletTopUp(wallet);
        set({ isBlockedModalVisible: isBlocked });
        return !isBlocked;
    },
    closeModal: () => set({ isBlockedModalVisible: false }),
}));
