import type { RaiseComplaintOption } from '../model/raiseComplaint.model';

export const ComplaintTypeOptions: RaiseComplaintOption[] = [
    {
        id: 'Transaction',
        value: 'Transaction',
    },
];

export const ComplaintDispositionOptions: RaiseComplaintOption[] = [
    {
        id: 'Transaction Successful, Amount Debited but services not received',
        value: 'Transaction Successful, Amount Debited but services not received',
    },
    {
        id: 'Transaction Successful, Amount Debited but Service Disconnected or Service Stopped',
        value: 'Transaction Successful, Amount Debited but Service Disconnected or Service Stopped',
    },
    {
        id: 'Transaction Successful, Amount Debited but Late Payment Surcharge Charges add in next bill',
        value: 'Transaction Successful, Amount Debited but Late Payment Surcharge Charges add in next bill',
    },
    {
        id: 'Erroneously paid in wrong account',
        value: 'Erroneously paid in wrong account',
    },
    {
        id: 'Duplicate Payment',
        value: 'Duplicate Payment',
    },
    {
        id: 'Erroneously paid the wrong amount',
        value: 'Erroneously paid the wrong amount',
    },
    {
        id: 'Payment information not received from Biller or Delay in receiving payment information from the Biller',
        value: 'Payment information not received from Biller or Delay in receiving payment information from the Biller',
    },
    {
        id: 'Bill Paid but Amount not adjusted or still showing due amount',
        value: 'Bill Paid but Amount not adjusted or still showing due amount',
    },
];
