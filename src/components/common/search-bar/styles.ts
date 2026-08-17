/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const SearchBarStyles = StyleSheet.create({
    np_container: {
        height: ms(48),
        paddingHorizontal: ms(14),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        borderWidth: 1,
        borderColor: colors.np_primary + '1A',
        borderRadius: ms(15),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_input: {
        flex: 1,
        height: '100%',
        padding: 0,
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
    np_clear_button: {
        width: ms(26),
        height: ms(26),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(9),
        backgroundColor: colors.np_error + '0D',
        borderWidth: 1,
        borderColor: colors.np_error + '0D',
    },
});
