import { create } from 'zustand';
import { useWalletStore } from './wallet.store';
import type { WalletDetailsResponse } from './wallet.type';

/** Zero/negative balances, or a balance below a required amount, need a top-up. */
export const needsWalletTopUp = (
    wallet: WalletDetailsResponse | null,
    requiredAmount = 0,
) =>
    wallet?.payInWalletStatus === 'ACTIVE' &&
    (requiredAmount > 0
        ? wallet.payInAvailableBalance < requiredAmount
        : wallet.payInAvailableBalance <= 0);

type WalletAccessState = {
    isBlockedModalVisible: boolean;
    requiredAmount: number | null;
    checkWalletAccess: (requiredAmount?: number) => boolean;
    closeModal: () => void;
};

/** Call before a wallet-dependent action; false means the action must stop. */
export const useWalletAccessStore = create<WalletAccessState>((set) => ({
    isBlockedModalVisible: false,
    requiredAmount: null,
    checkWalletAccess: (requiredAmount = 0) => {
        const wallet = useWalletStore.getState().walletDetails;
        const amount = Number.isFinite(requiredAmount)
            ? Math.max(requiredAmount, 0)
            : 0;
        const isBlocked =
            wallet?.payInWalletStatus !== 'ACTIVE' ||
            needsWalletTopUp(wallet, amount);
        set({
            isBlockedModalVisible: isBlocked,
            requiredAmount: isBlocked && amount > 0 ? amount : null,
        });
        return !isBlocked;
    },
    closeModal: () =>
        set({ isBlockedModalVisible: false, requiredAmount: null }),
}));
