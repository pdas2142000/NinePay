import {
    needsWalletTopUp,
    useWalletAccessStore,
} from '../src/store/wallet/walletAccess.store';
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

it('requires adding money when only reserved funds remain and allows retry after top-up', () => {
    const checkAccess = useWalletAccessStore.getState().checkWalletAccess;
    useWalletStore.getState().setWalletDetails({
        ...wallet,
        payInWalletStatus: 'ACTIVE',
        payInAvailableBalance: 0,
        payInLockedBalance: 100,
    });
    expect(needsWalletTopUp(useWalletStore.getState().walletDetails)).toBe(
        true,
    );
    expect(checkAccess()).toBe(false);
    expect(useWalletAccessStore.getState().isBlockedModalVisible).toBe(true);
    useWalletStore
        .getState()
        .setWalletDetails({ ...wallet, payInWalletStatus: 'ACTIVE' });
    expect(checkAccess()).toBe(true);
    expect(useWalletAccessStore.getState().isBlockedModalVisible).toBe(false);
});

it.each([-100, -0.01, 0, 0.01])(
    'checks available balance %s before allowing services',
    (balance) => {
        useWalletStore.getState().setWalletDetails({
            ...wallet,
            payInWalletStatus: 'ACTIVE',
            payInAvailableBalance: balance,
        });
        expect(needsWalletTopUp(useWalletStore.getState().walletDetails)).toBe(
            balance <= 0,
        );
        expect(useWalletAccessStore.getState().checkWalletAccess()).toBe(
            balance > 0,
        );
        expect(useWalletAccessStore.getState().isBlockedModalVisible).toBe(
            balance <= 0,
        );
    },
);

it('keeps blocked and unactivated wallets out of the add-money prompt', () => {
    expect(needsWalletTopUp({ ...wallet, payInAvailableBalance: 0 })).toBe(
        false,
    );
    expect(
        needsWalletTopUp({
            ...wallet,
            payInWalletStatus: null,
            payInAvailableBalance: 0,
        }),
    ).toBe(false);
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
