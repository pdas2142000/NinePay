/**Hooks */
import { useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';

type BbpsBillDetailsRoute = RouteProp<
    ContentStackParamList,
    'BbpsBillDetailsScreen'
>;

const formatBillAmount = (amount?: string) => {
    const amountInPaise = Number(amount);

    if (!Number.isFinite(amountInPaise)) return '₹0.00';

    return `₹${(amountInPaise / 100).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
};

const formatBillDate = (date?: string) => {
    if (!date || !dayjs(date).isValid()) return '—';

    return dayjs(date).format('DD MMM YYYY');
};

const formatCountdown = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const timeParts = [minutes, seconds].map((value) =>
        String(value).padStart(2, '0'),
    );

    if (hours > 0) timeParts.unshift(String(hours).padStart(2, '0'));

    return timeParts.join(':');
};

const useBbpsBillDetailsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const {
        billFetchResponse,
        billerTimeoutMinutes,
        billerName,
        billerIcon,
    } = useRoute<BbpsBillDetailsRoute>().params;
    const bill = billFetchResponse.billerResponse;
    const [secondsRemaining, setSecondsRemaining] = useState(() =>
        Math.max(0, Math.floor(billerTimeoutMinutes * 60)),
    );

    useEffect(() => {
        if (secondsRemaining <= 0) return;

        const countdownTimer = setInterval(() => {
            setSecondsRemaining((current) => Math.max(0, current - 1));
        }, 1000);

        return () => clearInterval(countdownTimer);
    }, [secondsRemaining]);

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

    return {
        scrollY,
        onScroll,
        scrollRef,
        billFetchResponse,
        billerTimeoutMinutes,
        billerName,
        billerIcon,
        bill,
        billDetails,
        formattedAmount: formatBillAmount(bill?.billAmount),
        countdown: formatCountdown(secondsRemaining),
        isBillExpired: secondsRemaining === 0,
    };
};

export default useBbpsBillDetailsViewModel;
