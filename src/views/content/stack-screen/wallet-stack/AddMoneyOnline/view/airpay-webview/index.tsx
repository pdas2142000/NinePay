import { View } from 'react-native';
import React, { useRef } from 'react';
import { AirpayWebViewstyles as styles } from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';
import { AirpayWebviewProps } from '../../model/addMoneyOnline.model';
import { useNavigation } from '@react-navigation/native';

const AirpayWebview: React.FC<AirpayWebviewProps> = ({ route }) => {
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
            navigation.replace('PaymentStatusScreen', { orderId });

            return false;
        }
        return true;
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.webViewContainer}>
                <WebView
                    source={{
                        html: paymentHtml,
                    }}
                    javaScriptEnabled
                    domStorageEnabled
                    thirdPartyCookiesEnabled
                    sharedCookiesEnabled
                    setSupportMultipleWindows={false}
                    originWhitelist={['*']}
                    onShouldStartLoadWithRequest={(request) =>
                        handleUrlChange(request.url)
                    }
                    onNavigationStateChange={(navState) =>
                        handleUrlChange(navState.url)
                    }
                />
            </View>
        </SafeAreaView>
    );
};

export default AirpayWebview;

// https://ninepay.in/airpay-payment-status
