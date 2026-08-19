/**Hooks */
import { useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import dayjs from 'dayjs';
import { useMemo, useRef, useState } from 'react';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';

/**Context */
import { useToast } from '@store/toast/toast.selector';
import { useWallet } from '@store/wallet/wallet.selector';

type BbpsBillDetailsRoute = RouteProp<
    ContentStackParamList,
    'BbpsBillDetailsScreen'
>;

const parsePaise = (amount?: string | null) => {
    const value = Number(amount);
    return Number.isFinite(value) && value >= 0 ? value : null;
};

const formatRupees = (amount: number) =>
    `₹${amount.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

const formatBillDate = (date?: string | null) => {
    if (!date || !dayjs(date).isValid()) return '—';
    return dayjs(date).format('DD MMM YYYY');
};

const isTrue = (value: string | boolean | null | undefined) =>
    value === true || String(value).toLowerCase() === 'true';

const normalizeLabel = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9]/g, '');

const useBbpsBillDetailsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { showToast } = useToast();
    const { walletDetails } = useWallet();
    const { billFetchResponse, billerMetadata, billerName, billerIcon } =
        useRoute<BbpsBillDetailsRoute>().params;
    const bill = billFetchResponse.billerResponse;
    const fetchedAmountInPaise = parsePaise(bill?.billAmount);
    const fetchedAmountInRupees = (fetchedAmountInPaise ?? 0) / 100;
    const [isConfirmVisible, setIsConfirmVisible] = useState(false);
    const [isPaymentPending, setIsPaymentPending] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState(() =>
        String(fetchedAmountInRupees || ''),
    );
    const paymentGuardRef = useRef(false);

    const billDetails = [
        bill?.billNumber
            ? { label: 'Bill Number', value: bill.billNumber }
            : null,
        bill?.billPeriod
            ? { label: 'Bill Period', value: bill.billPeriod }
            : null,
        bill?.billDate
            ? { label: 'Bill Date', value: formatBillDate(bill.billDate) }
            : null,
        bill?.dueDate
            ? { label: 'Due Date', value: formatBillDate(bill.dueDate) }
            : null,
    ].filter((item): item is { label: string; value: string } => item !== null);

    const additionalInfo = billFetchResponse.additionalInfo?.info ?? [];
    const getAdditionalValue = (...labels: string[]) => {
        const normalizedLabels = labels.map(normalizeLabel);
        return additionalInfo.find((item) =>
            normalizedLabels.includes(normalizeLabel(item.infoName)),
        )?.infoValue;
    };

    const tagStatus = getAdditionalValue('Tag Status');
    const isTagActive = !tagStatus || tagStatus.toUpperCase() === 'ACTIVE';
    const minTopUp = Number(
        getAdditionalValue(
            'Minimum Amount for Top-up',
            'Minimum Recharge Amount',
        ),
    );
    const maxTopUp = Number(
        getAdditionalValue(
            'Maximum Permissible Recharge Amount',
            'Maximum Recharge Amount',
        ),
    );
    const formattedTopUpRange =
        Number.isFinite(minTopUp) && Number.isFinite(maxTopUp)
            ? `${formatRupees(minTopUp)} - ${formatRupees(maxTopUp)}`
            : null;

    const paymentModes =
        billerMetadata.billerPaymentModes?.paymentModeList ?? [];
    const selectedPaymentMode =
        paymentModes.find(
            ({ paymentModeName }) => paymentModeName.toUpperCase() === 'CASH',
        )?.paymentModeName ??
        paymentModes[0]?.paymentModeName ??
        null;
    const supportsAgentChannel =
        billerMetadata.billerPaymentChannels?.paymentChannelList?.some(
            ({ paymentChannelName }) =>
                paymentChannelName.toUpperCase() === 'AGT',
        ) ?? false;
    const isBillerActive =
        !billerMetadata.billerStatus ||
        billerMetadata.billerStatus.toUpperCase() === 'ACTIVE';
    const amountInRupees = Number(paymentAmount);
    const availableBalance = Number(walletDetails?.payInAvailableBalance ?? 0);
    const hasEnoughBalance = availableBalance >= amountInRupees;
    const acceptsAdhocAmount = isTrue(billerMetadata.billerAdhoc);
    const paymentExactness =
        billerMetadata.billerPaymentExactness?.trim() || 'Exact';
    const normalizedExactness = paymentExactness.toLowerCase();
    const canEditAmount = acceptsAdhocAmount || normalizedExactness !== 'exact';

    const amountValidationError = useMemo(() => {
        if (!Number.isFinite(amountInRupees) || amountInRupees <= 0) {
            return 'Enter a valid payment amount.';
        }
        if (Number.isFinite(minTopUp) && amountInRupees < minTopUp) {
            return `Minimum permitted amount is ${formatRupees(minTopUp)}.`;
        }
        if (Number.isFinite(maxTopUp) && amountInRupees > maxTopUp) {
            return `Maximum permitted amount is ${formatRupees(maxTopUp)}.`;
        }
        if (
            normalizedExactness === 'exact' &&
            amountInRupees !== fetchedAmountInRupees
        ) {
            return `This biller accepts exactly ${formatRupees(
                fetchedAmountInRupees,
            )}.`;
        }
        if (
            (normalizedExactness.includes('above') ||
                normalizedExactness === 'exactup') &&
            amountInRupees < fetchedAmountInRupees
        ) {
            return `Amount must be at least ${formatRupees(
                fetchedAmountInRupees,
            )}.`;
        }
        if (
            (normalizedExactness.includes('below') ||
                normalizedExactness === 'exactdown') &&
            amountInRupees > fetchedAmountInRupees
        ) {
            return `Amount cannot exceed ${formatRupees(
                fetchedAmountInRupees,
            )}.`;
        }
        return null;
    }, [
        amountInRupees,
        fetchedAmountInRupees,
        maxTopUp,
        minTopUp,
        normalizedExactness,
    ]);

    const paymentBlockReason = useMemo(() => {
        if (!bill || fetchedAmountInPaise === null) {
            return 'A valid payable amount was not returned by the biller.';
        }
        if (amountValidationError) return amountValidationError;
        if (!isBillerActive) return 'This biller is currently unavailable.';
        if (!supportsAgentChannel) {
            return 'This biller does not support the agent payment channel.';
        }
        if (!isTagActive) {
            return `Payment is unavailable because the tag status is ${tagStatus}.`;
        }
        if (!selectedPaymentMode) {
            return 'No supported payment mode is available for this biller.';
        }
        if (!hasEnoughBalance) {
            return 'Your NinePay wallet balance is insufficient for this payment.';
        }
        return null;
    }, [
        amountValidationError,
        bill,
        fetchedAmountInPaise,
        hasEnoughBalance,
        isBillerActive,
        isTagActive,
        selectedPaymentMode,
        supportsAgentChannel,
        tagStatus,
    ]);

    const openPaymentConfirmation = () => {
        if (paymentBlockReason) {
            showToast('error', paymentBlockReason);
            return;
        }
        setIsConfirmVisible(true);
    };

    const handleDummyPayment = async () => {
        if (paymentGuardRef.current || paymentBlockReason) return;

        paymentGuardRef.current = true;
        setIsPaymentPending(true);

        try {
            await new Promise<void>((resolve) =>
                setTimeout(() => resolve(), 700),
            );
            setIsConfirmVisible(false);
            showToast(
                'info',
                'Payment API is not connected yet. No wallet amount was debited.',
            );
        } finally {
            paymentGuardRef.current = false;
            setIsPaymentPending(false);
        }
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        billFetchResponse,
        billerName,
        billerIcon,
        bill,
        billDetails,
        additionalInfo,
        formattedAmount: Number.isFinite(amountInRupees)
            ? formatRupees(amountInRupees)
            : '₹0.00',
        amountLabel: 'Payable amount',
        tagStatus,
        formattedTopUpRange,
        availableBalance: formatRupees(availableBalance),
        canEditAmount,
        paymentAmount,
        setPaymentAmount: (value: string) =>
            setPaymentAmount(value.replace(/[^0-9.]/g, '')),
        paymentBlockReason,
        isConfirmVisible,
        setIsConfirmVisible,
        isPaymentPending,
        openPaymentConfirmation,
        handleDummyPayment,
    };
};

export default useBbpsBillDetailsViewModel;
