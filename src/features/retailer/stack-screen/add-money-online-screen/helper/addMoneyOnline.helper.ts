/**Local Import */
import {
    MethordDataType,
    QuickAmount,
} from '../model/addMoneyOnline.model';

/**Images */
import UseImage from '@images/use.svg';

export const QUICK_AMOUNTS: QuickAmount[] = [
    {
        id: '100',
        amount: 100,
    },
    {
        id: '500',
        amount: 500,
    },
    {
        id: '1000',
        amount: 1000,
    },
    {
        id: '2000',
        amount: 2000,
    },
];

export const MethordData: MethordDataType[] = [
    {
        id: 'URBANRUPEE',
        Icon: UseImage,
        title: 'Urbanrupee',
        subtitle: 'Add with Urbanrupee',
    },
    {
        id: 'AIRPAY',
        Icon: UseImage,
        title: 'Airpay',
        subtitle: 'Add with Airpay',
    },
];
