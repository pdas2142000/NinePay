/** React Imports */
import { StyleSheet } from 'react-native';

/** Styles   */
import { colors, isTab, ms } from '../../../../theme';

/** Main Export */
export const splashScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_logo_box: {
        width: isTab ? ms(200) : ms(160),
        height: isTab ? ms(150) : ms(160),
    },
    np_image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
});