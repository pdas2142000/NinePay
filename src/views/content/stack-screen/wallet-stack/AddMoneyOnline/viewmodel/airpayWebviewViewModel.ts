/**React Imports */
import { ComponentRef, useEffect, useRef, useState } from 'react';

/**Library */
import { BackHandler } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation, useRoute } from '@react-navigation/native';

/**Local Import */
import { AirpayWebviewRouteProp } from '../model/addMoneyOnline.model';

/**Main Export */
export const useAirPayWebviewViewModel = () => {
    const route = useRoute<AirpayWebviewRouteProp>();
    const { paymentHtml } = route.params;
    const [backHanddleModel, setBackHanddleModel] = useState(false);

    const orderId =
        paymentHtml
            .match(/<strong>\s*Order ID:\s*<\/strong>\s*([^<]+)/)?.[1]
            ?.trim() ?? '';

    const webViewRef = useRef<ComponentRef<typeof WebView>>(null);
    const navigation = useNavigation<any>();

    /**
     * Handle WebView URL interception
     * Detect payment status redirect and navigate to payment status screen
     */
    const shouldInterceptUrl = (url: string): boolean => {
        if (!url) return false;

        // Matches both success/failed redirect endpoint
        if (url.includes('ninepay.in/airpay-payment-status')) {
            // 2. Stop loading natively
            webViewRef.current?.stopLoading();

            // 3. Navigate directly to app screen
            navigation.replace('PaymentStatusScreen', {
                orderId,
                status: 'success',
            });

            return true;
        }
        return false;
    };

    /**
     * Handle Android hardware back button press
     * Show confirmation modal instead of closing payment directly
     */
    const handleBackPress = () => {
        setBackHanddleModel(true);
        return true; // block default back navigation
    };

    // Register hardware back handler
    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            handleBackPress,
        );

        return () => backHandler.remove();
    }, []);

    /**
     * Close payment flow from confirmation modal
     * Navigate user to payment status screen
     */
    const onClosePayment = () => {
        setBackHanddleModel(false);

        navigation.replace('PaymentStatusScreen', {
            orderId,
            status: 'success',
        });
    };

    return {
        paymentHtml,
        webViewRef,
        shouldInterceptUrl,

        //model
        backHanddleModel,
        setBackHanddleModel,
        onClosePayment,
    };
};

export default useAirPayWebviewViewModel;
