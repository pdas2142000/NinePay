/**React Imports */
import { useMemo, useCallback } from 'react';

/**Store */
import { useToast } from '@store/toast/toast.selector';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import { useWalletAccessStore } from '@store/wallet/walletAccess.store';

import {
    DENOMINATION_CONFIGS,
    type DenominationConfig,
} from '../model/denomination.config';

export interface DenominationRowItem extends DenominationConfig {
    count: number;
    countString: string;
    amount: number;
    formattedAmount: string;
}

const useSetDenominationViewModel = () => {
    const { showToast } = useToast();
    const checkWalletAccess = useWalletAccessStore(
        (state) => state.checkWalletAccess,
    );

    const {
        denominations,
        setDenomination,
        depositAmount,
        setDepositAmount,
        clearDenominations,
    } = usePaymentServiceStore();

    const numericDepositAmount = Number(depositAmount);
    const hasValidDeposit =
        /^\d+$/.test(depositAmount) &&
        Number.isSafeInteger(numericDepositAmount) &&
        numericDepositAmount > 0;

    const getCount = useCallback(
        (value: number): number => {
            return (
                denominations.find((item) => item.value === value)?.count ?? 0
            );
        },
        [denominations],
    );

    const handleIncrement = useCallback(
        (value: number) => {
            if (!hasValidDeposit) return;
            const current = getCount(value);
            setDenomination(value, current + 1);
        },
        [getCount, setDenomination, hasValidDeposit],
    );

    const handleDecrement = useCallback(
        (value: number) => {
            if (!hasValidDeposit) return;
            const current = getCount(value);
            if (current > 0) {
                setDenomination(value, current - 1);
            }
        },
        [getCount, setDenomination, hasValidDeposit],
    );

    const handleCountChange = useCallback(
        (value: number, text: string) => {
            if (!hasValidDeposit) return;
            const cleanDigits = text.replace(/\D/g, '');
            const parsed = cleanDigits ? Number(cleanDigits) : 0;
            if (Number.isSafeInteger(parsed) && parsed >= 0) {
                setDenomination(value, parsed);
            }
        },
        [setDenomination, hasValidDeposit],
    );

    const handleClearAll = useCallback(() => {
        clearDenominations();
    }, [clearDenominations]);

    const items: DenominationRowItem[] = useMemo(() => {
        return DENOMINATION_CONFIGS.map((config) => {
            const count = getCount(config.value);
            const amount = count * config.value;
            return {
                ...config,
                count,
                countString: count > 0 ? String(count) : '',
                amount,
                formattedAmount: `₹${amount.toLocaleString('en-IN')}`,
            };
        });
    }, [getCount]);

    const totalDenominationAmount = useMemo(() => {
        return items.reduce((sum, item) => sum + item.amount, 0);
    }, [items]);

    const totalNotesCount = useMemo(() => {
        return items.reduce((sum, item) => sum + item.count, 0);
    }, [items]);

    const formattedTotalAmount = useMemo(() => {
        return `₹${totalDenominationAmount.toLocaleString('en-IN')}`;
    }, [totalDenominationAmount]);

    const difference = hasValidDeposit
        ? numericDepositAmount - totalDenominationAmount
        : 0;
    const canContinue =
        hasValidDeposit && difference === 0 && totalDenominationAmount > 0;
    const isOverAmount = hasValidDeposit && difference < 0;
    const formattedDepositAmount = hasValidDeposit
        ? `₹${numericDepositAmount.toLocaleString('en-IN')}`
        : '—';
    const formattedDifference = `₹${Math.abs(difference).toLocaleString(
        'en-IN',
    )}`;
    const validationTitle = !hasValidDeposit
        ? 'Enter collected amount'
        : canContinue
        ? 'Amounts matched'
        : isOverAmount
        ? `${formattedDifference} extra added`
        : `${formattedDifference} remaining`;
    const validationMessage = !hasValidDeposit
        ? 'Enter a positive whole-rupee amount to match your denominations.'
        : canContinue
        ? 'Your denomination total matches the collected amount. You can continue.'
        : isOverAmount
        ? `Remove ${formattedDifference} from denominations to match your collected amount.`
        : `Add ${formattedDifference} in notes or coins to match your collected amount.`;

    const onContinue = useCallback(() => {
        if (!canContinue) {
            showToast('info', validationMessage);
            return;
        }
        if (!checkWalletAccess(numericDepositAmount)) return;
        usePaymentServiceStore.getState().nextStep();
    }, [
        canContinue,
        checkWalletAccess,
        numericDepositAmount,
        showToast,
        validationMessage,
    ]);

    return {
        items,
        depositAmount,
        setDepositAmount,
        totalDenominationAmount,
        totalNotesCount,
        formattedTotalAmount,
        formattedDepositAmount,
        hasValidDeposit,
        canContinue,
        isOverAmount,
        validationTitle,
        validationMessage,
        handleIncrement,
        handleDecrement,
        handleCountChange,
        handleClearAll,
        onContinue,
    };
};

export default useSetDenominationViewModel;
