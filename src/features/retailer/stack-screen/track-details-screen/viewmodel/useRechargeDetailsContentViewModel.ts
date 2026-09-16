import type { CommercialDetails } from '@comp/details-commercials';
import { formatDate, formatWithCommas, getStatusText } from '@utils';

interface UseRechargeDetailsContentViewModelParams {
    data: any;
    headerType?: string;
    getStatusColor: (status: string) => string;
}

const useRechargeDetailsContentViewModel = ({
    data,
    headerType,
    getStatusColor,
}: UseRechargeDetailsContentViewModelParams) => {
    const status = data?.status ?? data?.transactionPaymentStatus ?? '--';
    const commercialItems = [
        {
            label: 'GST',
            value: data?.gstAmount ?? data?.gst ?? data?.gstCharges,
        },
        {
            label: 'Surcharge',
            value:
                data?.surchargeAmount ??
                data?.surcharge ??
                data?.surchargeCharges,
        },
        {
            label: 'Commission',
            value:
                data?.commissionAmount ??
                data?.commission ??
                data?.commissionCharges,
        },
    ].filter(
        ({ value }) => value !== null && value !== undefined && value !== '',
    );

    const commercialDetails: CommercialDetails | null = commercialItems.length
        ? {
              items: commercialItems,
              total: data?.totalCharges ?? data?.totalCharge,
          }
        : null;

    return {
        isManualRecharge: headerType === 'manual',
        statusText: getStatusText(status),
        statusColor: getStatusColor(status),
        createdAt: formatDate(data?.createdAt, 'Do MMM YYYY hh:mm A'),
        requestId: data?.customeRechargeRequestId ?? data?.orderId ?? '--',
        amount: formatWithCommas(data?.amount),
        paymentMode: (data?.paymentMode ?? data?.chmod ?? '--').toUpperCase(),
        transactionValue: data?.transactionId ?? data?.statusMessage ?? '--',
        commercialDetails,
    };
};

export default useRechargeDetailsContentViewModel;
