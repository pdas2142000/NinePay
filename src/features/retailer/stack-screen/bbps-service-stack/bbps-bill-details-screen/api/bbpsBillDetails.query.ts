/**Libraries */
import { useMutation } from '@tanstack/react-query';

/**Local Imports */
import { payBbpsBill } from './bbpsBillDetails.api';

/**Types */
import type {
    BbpsBillPaymentRequestDto,
    BbpsBillPaymentResponseDto,
} from '../model/bbpsBillDetails.dto';

export const usePayBbpsBill = () =>
    useMutation<BbpsBillPaymentResponseDto, Error, BbpsBillPaymentRequestDto>({
        mutationFn: payBbpsBill,
    });
