/**React Imports */
import { StyleSheet } from 'react-native';

export const PaymentSuccessSkeletonStyles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 60,
    },

    successIcon: {
        marginBottom: 70,
    },

    title: {
        marginBottom: 12,
    },

    subtitle: {
        marginBottom: 6,
    },

    card: {
        width: '100%',
        marginTop: 28,
        padding: 16,
        borderRadius: 18,
        gap: 22,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    securityBox: {
        marginTop: 22,
        width: '100%',
        height: 72,
        borderRadius: 18,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        gap: 16,
    },

    actions: {
        marginTop: 20,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    doneButton: {
        position: 'absolute',
        bottom: 20,
    },
});
