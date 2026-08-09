/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import useAirpayWebViewViewModel from '../../viewmodel/useAirpayWebViewViewModel';

/**Component */
import ActionModal from '@comp/action-modal';
import ActionInfo from '@comp/action-info';

/**Library */
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

/**Styles */
import { AirpayWebViewstyles as styles } from './styles';
import { airpayInjectedScript } from '../../viewmodel/injectedScript';

/**Main Export */
const AirpayWebview: React.FC = () => {
    const {
        paymentHtml,
        webViewRef,
        shouldInterceptUrl,
        backHanddleModel,
        setBackHanddleModel,
        onClosePayment,
    } = useAirpayWebViewViewModel();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.webViewContainer}>
                <WebView
                    ref={webViewRef}
                    source={{ html: paymentHtml }}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    thirdPartyCookiesEnabled={true}
                    sharedCookiesEnabled={true}
                    setSupportMultipleWindows={false}
                    originWhitelist={['*']}
                    injectedJavaScriptBeforeContentLoaded={airpayInjectedScript}
                    // Injected JS stops the web page at DOM creation
                    // Catch URL when request is initialized
                    onShouldStartLoadWithRequest={(request) => {
                        const intercepted = shouldInterceptUrl(request.url);
                        return !intercepted;
                    }}
                    // Catch Android POST redirects immediately when frame load begins
                    onLoadStart={(syntheticEvent) => {
                        const { url } = syntheticEvent.nativeEvent;
                        shouldInterceptUrl(url);
                    }}
                    // Fallback check
                    onNavigationStateChange={(navState) => {
                        shouldInterceptUrl(navState.url);
                    }}
                />
            </View>
            <ActionModal
                {...{
                    isModalVisible: backHanddleModel,
                    setIsModalVisible: setBackHanddleModel,
                    isModalCenter: true,
                    onCloseModal: () => setBackHanddleModel(false),
                }}
            >
                <ActionInfo
                    {...{
                        setIsCloseModal: setBackHanddleModel,
                        onClick: onClosePayment,
                        title: 'Leave payment?',
                        description: 'Your payment may fail if you exit now.',
                        btnText: 'Exit',
                    }}
                />
            </ActionModal>
        </SafeAreaView>
    );
};

export default AirpayWebview;
