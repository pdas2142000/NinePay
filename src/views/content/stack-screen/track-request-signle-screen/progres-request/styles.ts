import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const ProgresRequestStyles = StyleSheet.create({
    np_row: {
        flexDirection: 'row',
        gap: ms(15),
    },
    np_left: {
        alignItems: 'center',
        marginLeft: ms(18),
    },
    np_icon_wrapper: {
        width: ms(30),
        height: ms(30),
        borderRadius: ms(100),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '08',
        zIndex: 1,
    },
    np_active_icon: {
        backgroundColor: colors.np_primary,
        borderColor: colors.np_primary,
    },
    np_line: {
        width: ms(2.5),
        flex: 1,
        backgroundColor: colors.np_text + '33',
    },
    np_content: {
        flex: 1,
        paddingBottom: ms(25),
    },
    np_title: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    np_wait_text: {
        fontSize: ms(12),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        marginTop: ms(5),
    },
    np_description: {
        fontSize: ms(12),
        lineHeight: ms(18),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
    },
});
