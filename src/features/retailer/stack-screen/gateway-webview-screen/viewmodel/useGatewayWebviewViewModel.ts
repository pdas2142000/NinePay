/**React Imports */
import { ComponentRef, useEffect, useRef, useState } from 'react';

/**Library */
import { BackHandler } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation, useRoute } from '@react-navigation/native';

/**Local Import */
import { GatewayWebviewRouteProp } from '../model/gatewayWebview.model';

/**Main Export */
export const useGatewayWebviewViewModel = () => {
    const route = useRoute<GatewayWebviewRouteProp>();
    const { paymentHtml, checkoutUrl, orderId: routeOrderId } = route.params;
    const [backHanddleModel, setBackHanddleModel] = useState(false);

    const orderId =
        routeOrderId ??
        paymentHtml
            ?.match(/<strong>\s*Order ID:\s*<\/strong>\s*([^<]+)/)?.[1]
            ?.trim() ??
        '';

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
            webViewRef.current?.stopLoading();
            navigation.popToTop();
            navigation.replace('PaymentStatusScreen', {
                orderId,
            });
            return true;
        }
        if (url.includes('ninepay.in/urbanrupee-payment-status')) {
            webViewRef.current?.stopLoading();
            navigation.popToTop();
            navigation.replace('PaymentStatusScreen', {
                orderId,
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

        navigation.popToTop();
        navigation.replace('PaymentStatusScreen', {
            orderId,
        });
    };

    return {
        paymentHtml,
        checkoutUrl,
        webViewRef,
        shouldInterceptUrl,

        //model
        backHanddleModel,
        setBackHanddleModel,
        onClosePayment,
    };
};

export default useGatewayWebviewViewModel;
