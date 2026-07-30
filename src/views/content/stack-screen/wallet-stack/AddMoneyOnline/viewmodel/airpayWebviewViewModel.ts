import { useNavigation, useRoute } from '@react-navigation/native';
import { AirpayWebviewRouteProp } from '../model/addMoneyOnline.model';
import { ComponentRef, useEffect, useRef, useState } from 'react';
import { WebView } from 'react-native-webview';
import { BackHandler } from 'react-native';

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

    const handleBackPress = () => {
        setBackHanddleModel(true);
        return true; // block default back navigation
    };

    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            handleBackPress,
        );

        return () => backHandler.remove();
    }, []);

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
        onClosePayment
    };
};

export default useAirPayWebviewViewModel;
