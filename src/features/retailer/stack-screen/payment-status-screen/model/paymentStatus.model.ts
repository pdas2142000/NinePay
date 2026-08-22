/**Library */
import { RouteProp } from '@react-navigation/native';

/**Types */
import type { BbpsBillPaymentResponseDto } from '../../bbps-service-stack/bbps-bill-details-screen/model/bbpsBillDetails.dto';

export interface accountDetailsType {
    label: string;
    value: string;
    status?:
        | 'SUCCESS'
        | 'FAILED'
        | 'INITIATED'
        | 'PENDING'
        | 'PAYMENT_FORM_CREATED';
    isCopy?: boolean;
    handleCopy?: (text: string) => void;
}

export interface AccountInfoRowProps {
    item: accountDetailsType;
    showDivider?: boolean;
}

export type PaymentStatusParams =
    | {
          orderId: string;
          type?: 'VIEW_TRANSACTION';
          bbpsPaymentResponse?: never;
          paidAt?: never;
      }
    | {
          orderId?: never;
          type: 'BBPS';
          bbpsPaymentResponse: BbpsBillPaymentResponseDto;
          paidAt: string;
      };

type RootStackParamList = {
    PaymentStatus: PaymentStatusParams;
};

export type PaymentStatusRouteProp = RouteProp<
    RootStackParamList,
    'PaymentStatus'
>;

export interface PaymentStatusApiProps {
    userId: string | null;
    orderId: string;
    enabled?: boolean;
}
