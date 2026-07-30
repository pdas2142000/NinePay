import { useNavigation, useRoute } from '@react-navigation/native';
import { AirpayWebviewRouteProp } from '../model/addMoneyOnline.model';
import { useRef } from 'react';
import WebView from 'react-native-webview';

const useAirPayWebviewViewModel = () => {
    const route = useRoute<AirpayWebviewRouteProp>();
    const { paymentHtml } = route.params;

    const orderId =
        paymentHtml
            .match(/<strong>\s*Order ID:\s*<\/strong>\s*([^<]+)/)?.[1]
            ?.trim() ?? '';

    const webViewRef = useRef<WebView>(null);

    const navigation = useNavigation<any>();

    const handleUrlChange = (url: string) => {
        if (url.startsWith('https://ninepay.in/airpay-payment-status')) {
            // Stop webview from loading the website
            webViewRef.current?.stopLoading();

            // REPLACE current WebView screen with PaymentStatusScreen directly
            // This destroys the WebView screen from navigation stack history
            navigation.replace('PaymentStatusScreen', {
                orderId,
                status: 'success',
            });

            return false;
        }
        return true;
    };

    return {
        paymentHtml,
        handleUrlChange,
    };
};

export default useAirPayWebviewViewModel;
