/**React Imports */
import { useMemo, useCallback } from 'react';

/**Store */
import { useToast } from '@store/toast/toast.selector';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';

/**Denomination Images */
import FiveHundredNote from '@images/deno_images/five_hundred_rupee.svg';
import TwoHundredNote from '@images/deno_images/two_hundred_rupee.svg';
import OneHundredNote from '@images/deno_images/one_hundred_rupee.svg';
import FiftyNote from '@images/deno_images/fifty_rupees.svg';
import TwentyNote from '@images/deno_images/twenty_rupee.svg';
import TenNote from '@images/deno_images/ten_rupee.svg';
import FiveCoin from '@images/deno_images/five_rupee.svg';
import TwoCoin from '@images/deno_images/two_rupee.svg';
import OneCoin from '@images/deno_images/one_rupee.svg';

export interface DenominationConfig {
    value: number;
    label: string;
    isCoin: boolean;
    Image: React.FC<{ width?: string | number; height?: string | number }>;
}

export const DENOMINATION_CONFIGS: DenominationConfig[] = [
    { value: 500, label: '₹500', isCoin: false, Image: FiveHundredNote },
    { value: 200, label: '₹200', isCoin: false, Image: TwoHundredNote },
    { value: 100, label: '₹100', isCoin: false, Image: OneHundredNote },
    { value: 50, label: '₹50', isCoin: false, Image: FiftyNote },
    { value: 20, label: '₹20', isCoin: false, Image: TwentyNote },
    { value: 10, label: '₹10', isCoin: false, Image: TenNote },
    { value: 5, label: '₹5', isCoin: true, Image: FiveCoin },
    { value: 2, label: '₹2', isCoin: true, Image: TwoCoin },
    { value: 1, label: '₹1', isCoin: true, Image: OneCoin },
];

export interface DenominationRowItem extends DenominationConfig {
    count: number;
    countString: string;
    amount: number;
    formattedAmount: string;
}

const useSetDenominationViewModel = () => {
    const { showToast } = useToast();
    const {
        denominations,
        setDenomination,
        depositAmount,
        setDepositAmount,
        clearDenominations,
    } = usePaymentServiceStore();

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
            const current = getCount(value);
            setDenomination(value, current + 1);
        },
        [getCount, setDenomination],
    );

    const handleDecrement = useCallback(
        (value: number) => {
            const current = getCount(value);
            if (current > 0) {
                setDenomination(value, current - 1);
            }
        },
        [getCount, setDenomination],
    );

    const handleCountChange = useCallback(
        (value: number, text: string) => {
            const cleanDigits = text.replace(/\D/g, '');
            const parsed = cleanDigits ? Number(cleanDigits) : 0;
            if (Number.isSafeInteger(parsed) && parsed >= 0) {
                setDenomination(value, parsed);
            }
        },
        [setDenomination],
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

    const onContinue = useCallback(() => {
        if (totalDenominationAmount <= 0) {
            showToast(
                'info',
                'Enter a valid denomination total before continuing.',
            );
            return;
        }
        usePaymentServiceStore.getState().nextStep();
    }, [totalDenominationAmount, showToast]);

    return {
        items,
        depositAmount,
        setDepositAmount,
        totalDenominationAmount,
        totalNotesCount,
        formattedTotalAmount,
        handleIncrement,
        handleDecrement,
        handleCountChange,
        handleClearAll,
        onContinue,
    };
};

export default useSetDenominationViewModel;
