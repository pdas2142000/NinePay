import { useWalletAccessStore } from '../src/store/wallet/walletAccess.store';
import { useWalletStore } from '../src/store/wallet/wallet.store';
import type { WalletDetailsResponse } from '../src/store/wallet/wallet.type';

const wallet: WalletDetailsResponse = {
    userId: 'retailer',
    walletUserStatus: 'APPROVED',
    payInWalletStatus: 'INACTIVE',
    payInAvailableBalance: 100,
    payInLockedBalance: 0,
    payInTotalBalance: 100,
    payOutWalletStatus: 'ACTIVE',
    payOutAvailableBalance: 0,
    payOutLockedBalance: 0,
    payOutTotalBalance: 0,
    walletSubmissionId: 'submission',
};

it('requires activation for a new user whose pay-in wallet status is null', () => {
    useWalletStore.getState().setWalletDetails({
        ...wallet,
        walletUserStatus: 'UNDER_REVIEW',
        payInWalletStatus: null,
        payOutWalletStatus: null,
    });
    expect(useWalletAccessStore.getState().checkWalletAccess()).toBe(false);
    expect(useWalletAccessStore.getState().isBlockedModalVisible).toBe(true);
});

afterEach(() => {
    useWalletStore.getState().clearWalletDetails();
    useWalletAccessStore.getState().closeModal();
});

it('blocks an approved user with an inactive pay-in wallet even when pay-out is active', () => {
    useWalletStore.getState().setWalletDetails(wallet);
    expect(useWalletAccessStore.getState().checkWalletAccess()).toBe(false);
    expect(useWalletAccessStore.getState().isBlockedModalVisible).toBe(true);
});

it('uses the latest summary when the same action is retried after reactivation', () => {
    const checkAccess = useWalletAccessStore.getState().checkWalletAccess;
    useWalletStore.getState().setWalletDetails(wallet);
    expect(checkAccess()).toBe(false);
    useWalletStore
        .getState()
        .setWalletDetails({ ...wallet, payInWalletStatus: 'ACTIVE' });
    expect(checkAccess()).toBe(true);
    expect(useWalletAccessStore.getState().isBlockedModalVisible).toBe(false);
});

it('allows dismissing the information and shows it again on another blocked action', () => {
    useWalletStore.getState().setWalletDetails(wallet);
    useWalletAccessStore.getState().checkWalletAccess();
    useWalletAccessStore.getState().closeModal();
    expect(useWalletAccessStore.getState().isBlockedModalVisible).toBe(false);
    expect(useWalletAccessStore.getState().checkWalletAccess()).toBe(false);
    expect(useWalletAccessStore.getState().isBlockedModalVisible).toBe(true);
});
