import type { WithdrawalDetailsResponse } from '../model/trackDetails.model';
import {
    formatDate,
    formatText,
    formatWithCommas,
    getStatusText,
} from '@utils';


const useWithdrawalDetailsContentViewModel = (
    data: WithdrawalDetailsResponse,
    getStatusColor: (status: string) => string,
) => {
    const status = data.status ?? '--';

    return {
        statusText: getStatusText(status),
        statusColor: getStatusColor(status),
        updatedAt: formatDate(
            data.updatedAt ?? data.createdAt,
            'Do MMM YYYY hh:mm A',
        ),
        amount: `₹${formatWithCommas(data.amount)}`,
        action: formatText(data.action ?? status),
        remarks: data.remarks?.trim(),
        hasContactDetails: Boolean(data.phone || data.email),
    };
};

export default useWithdrawalDetailsContentViewModel;
