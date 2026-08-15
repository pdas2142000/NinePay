/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ToggleSwitchStyles = StyleSheet.create({
    switchContainer: {
        width: ms(60),
        height: ms(26),
        borderRadius: ms(20),
        paddingHorizontal: ms(3),
        justifyContent: 'center',
        position: 'relative',
        borderWidth: ms(1),
    },
    switchActive: {
        backgroundColor: colors.np_primary + '33',
        borderColor: colors.np_primary + '33',
    },
    switchInactive: {
        backgroundColor: colors.np_text + '0D',
        borderColor: colors.np_text + '0D',
    },
    thumb: {
        width: ms(20),
        height: ms(20),
        borderRadius: ms(11),
        backgroundColor: colors.np_white,
        position: 'absolute',
    },
    sideText: {
        position: 'absolute',
        top: '40%',
        transform: [{ translateY: -7 }],
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
});
