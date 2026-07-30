/**Hooks */
import useScrollHandler from '@hooks/useScrollHandler';

/**Libraries */
import Clipboard from '@react-native-clipboard/clipboard';

/**Local Import */
import { accountDetailsType } from '../model/paymentStatus.model';

/**Mian Export */
const usePaymentStatusViewmodel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**Account details */
    const accountDetails: accountDetailsType[] = [
        {
            label: 'Amount',
            value: '1,050.00',
            status: 'success',
        },
        {
            label: 'Transaction ID',
            value: '1234567890',
            isCopy: true,
            handleCopy: (text: string) => {
                Clipboard.setString(text);
            },
        },
        {
            label: 'Date & Time',
            value: '28 Dec 2022, 10:00 AM',
        },
    ];

    return { scrollY, onScroll, scrollRef, accountDetails };
};

export default usePaymentStatusViewmodel;
