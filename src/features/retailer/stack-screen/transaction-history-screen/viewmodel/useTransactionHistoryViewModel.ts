/**Library */
import { useRoute } from '@react-navigation/native';

/**Local Import */
import {
    accountDetailsType,
    TransactionHistoryRouteProp,
} from '../model/transactionHistory.model';
import { formatDate, formatText, formatWithCommas } from '@utils';

const PG_SURCHARGE_SOURCE = 'PG_SURCHARGE';
const GST_RATE = 0.18;

const getChargeAmount = (remarks: string, key: string): number | null => {
    const match = remarks.match(
        new RegExp(`${key}\\s*=\\s*([\\d,]+(?:\\.\\d+)?)`, 'i'),
    );

    if (!match?.[1]) return null;

    const amount = Number(match[1].replace(/,/g, ''));
    return Number.isFinite(amount) ? amount : null;
};

const getDisplayRemarks = (
    sourceType?: string,
    remarks?: string,
): string | undefined => {
    if (!remarks) return undefined;

    if (sourceType?.trim().toUpperCase() !== PG_SURCHARGE_SOURCE) {
        return formatText(remarks);
    }

    const pgSurcharge = getChargeAmount(remarks, 'pgSurcharge');
    const ninePaySurcharge = getChargeAmount(remarks, 'ninePaySurcharge');

    if (pgSurcharge === null || ninePaySurcharge === null) {
        return 'Payment gateway processing charge including 18% GST.';
    }

    const surcharge = pgSurcharge + ninePaySurcharge;
    const gst = surcharge * GST_RATE;
    const totalCharge = surcharge + gst;

    return `Surcharge ₹${formatWithCommas(
        surcharge,
    )} + GST (18%) ₹${formatWithCommas(gst)} = Total charge ₹${formatWithCommas(
        totalCharge,
    )}`;
};

/**Hooks */
import { useReceiptActions, useScrollHandler } from '@hooks';

const useTransactionHistoryViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const route = useRoute<TransactionHistoryRouteProp>();
    const { transactionInfo } = route.params || {};
    const displayRemarks = getDisplayRemarks(
        transactionInfo?.sourceType,
        transactionInfo?.remarks,
    );

    const isPgSurcharge =
        transactionInfo?.sourceType?.trim().toUpperCase() ===
        PG_SURCHARGE_SOURCE;

    const { viewShotRef, isCapturing, handleShare, handleDownload } =
        useReceiptActions({
            shareMessage:
                'Transaction successful! Thank you for using NinePay. Your transaction receipt is attached.',
        });

    const accountDetails: accountDetailsType[] = [
        {
            label: 'Status',
            value: formatText(transactionInfo?.status) ?? '--',
        },
        {
            label: 'Reference ID',
            value: transactionInfo?.referenceId ?? '--',
        },
        {
            label: 'Transaction ID',
            value: transactionInfo?.transactionId ?? '--',
        },
        {
            label: 'Transaction Type',
            value: formatText(transactionInfo?.transactionType) ?? '--',
        },
        {
            label: 'Date & Time',
            value:
                formatDate(transactionInfo?.date, 'Do MMM YYYY, hh:mm A') ??
                '--',
        },
        ...(!isCapturing
            ? [
                  {
                      label: 'Opening Balance',
                      value:
                          transactionInfo?.previousBalance != null
                              ? `₹${formatWithCommas(transactionInfo.previousBalance)}`
                              : '--',
                  },
              ]
            : []),
        {
            label: isPgSurcharge ? 'Charge Details' : 'Remarks:',
            value: displayRemarks ?? '--',
        },
    ];

    const isPatmentCredit = transactionInfo?.status === 'CREDIT';

    return {
        scrollY,
        onScroll,
        scrollRef,
        accountDetails,
        transactionInfo,
        handleShare,
        viewShotRef,
        isCapturing,
        handleDownload,
        isPatmentCredit,
    };
};

export default useTransactionHistoryViewModel;
