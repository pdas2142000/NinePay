/**Network */
import { makeRequest } from '@core/network/makeRequest';

/**Types */
import type {
    BbpsBillPaymentRequestDto,
    BbpsBillPaymentResponseDto,
} from '../model/bbpsBillDetails.dto';

export const payBbpsBill = (
    payload: BbpsBillPaymentRequestDto,
): Promise<BbpsBillPaymentResponseDto> =>
    makeRequest<BbpsBillPaymentResponseDto, BbpsBillPaymentRequestDto>({
        service: 'bbps',
        method: 'post',
        url: '/api/bbps/bill-payment',
        data: payload,
    });
