/**React Imports */
import { StyleSheet } from 'react-native';

export const GatewayWebviewStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },

    webViewContainer: {
        flex: 1,
    },

    loader: {
        ...StyleSheet.absoluteFill,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
});
