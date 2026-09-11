import { create } from 'zustand';
import { useWalletStore } from './wallet.store';

type WalletAccessState = {
    isBlockedModalVisible: boolean;
    checkWalletAccess: () => boolean;
    closeModal: () => void;
};

/** Call before a wallet-dependent action; false means the action must stop. */
export const useWalletAccessStore = create<WalletAccessState>((set) => ({
    isBlockedModalVisible: false,
    checkWalletAccess: () => {
        const isBlocked =
            useWalletStore.getState().walletDetails?.payInWalletStatus ===
            'INACTIVE';
        set({ isBlockedModalVisible: isBlocked });
        return !isBlocked;
    },
    closeModal: () => set({ isBlockedModalVisible: false }),
}));
