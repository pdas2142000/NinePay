/**Hooks */
import useScrollHandler from '@hooks/useScrollHandler';

/**Libraries */
import Clipboard from '@react-native-clipboard/clipboard';
import { useRoute } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';

/**Local Import */
import {
    accountDetailsType,
    PaymentStatusRouteProp,
} from '../model/paymentStatus.model';

/**Mian Export */
const usePaymentStatusViewmodel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const route = useRoute<PaymentStatusRouteProp>();
    const navigation = useNavigation<any>();
    const { orderId, status } = route.params; // status is success or failed but when integreate payment staus api remove it both file

    console.log('object', orderId, status);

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

    const GoBack = () => {
        navigation.popToTop();
        navigation.navigate('BottomNavigation', {
            screen: 'WalletScreen',
        });
    };

    return { scrollY, onScroll, scrollRef, accountDetails, status, GoBack };
};

export default usePaymentStatusViewmodel;
