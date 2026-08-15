/**React Imports */
import { StyleSheet } from 'react-native';

export const ImageBoxStyles = StyleSheet.create({
    np_container: {
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
    },
    np_image: {
        width: '100%',
        height: '100%',
    },
    np_loader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
    },
});
