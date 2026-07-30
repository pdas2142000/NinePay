/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import useAirPayWebviewViewModel from '../../viewmodel/airpayWebviewViewModel';

/**Liabary */
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

/**Styles */
import { AirpayWebViewstyles as styles } from './styles';

/**Main Export */
const AirpayWebview: React.FC = () => {
    const { handleUrlChange, paymentHtml } = useAirPayWebviewViewModel();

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
                    onNavigationStateChange={(navState) => {
                        handleUrlChange(navState.url);
                    }}
                />
            </View>
        </SafeAreaView>
    );
};

export default AirpayWebview;
