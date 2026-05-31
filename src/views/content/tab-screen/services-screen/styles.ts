import { StyleSheet } from 'react-native';

export const ServicesScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
    },

    title: {
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 30,
    },

    button: {
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: '#1677FF',
        marginBottom: 12,
    },

    buttonText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 16,
    } as any,

    image: {
        width: '100%',
        height: 400,
        marginTop: 20,
        borderRadius: 12,
        resizeMode: 'contain',
    },

    placeholder: {
        height: 400,
        marginTop: 20,
        borderRadius: 12,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
