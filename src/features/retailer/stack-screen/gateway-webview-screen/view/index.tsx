/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import useGatewayWebviewViewModel from '../viewmodel/useGatewayWebviewViewModel';

/**Component */
import ActionModal from '@comp/action-modal';
import ActionInfo from '@comp/action-info';

/**Library */
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

/**Styles */
import { GatewayWebviewStyles as styles } from './styles';
import { gatewayInjectedScript } from '../viewmodel/injectedScript';

/**Main Export */
const GatewayWebview: React.FC = () => {
    const {
        paymentHtml,
        checkoutUrl,
        webViewRef,
        shouldInterceptUrl,
        backHanddleModel,
        setBackHanddleModel,
        onClosePayment,
    } = useGatewayWebviewViewModel();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.webViewContainer}>
                <WebView
                    ref={webViewRef}
                    source={
                        checkoutUrl
                            ? { uri: checkoutUrl }
                            : { html: paymentHtml ?? '' }
                    }
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    thirdPartyCookiesEnabled={true}
                    sharedCookiesEnabled={true}
                    setSupportMultipleWindows={false}
                    originWhitelist={['*']}
                    injectedJavaScriptBeforeContentLoaded={
                        gatewayInjectedScript
                    }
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

export default GatewayWebview;
