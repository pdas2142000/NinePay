/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const NoticeCardStyles = StyleSheet.create({
    withFooter: {
        flexDirection: 'column',
        alignItems: 'stretch',
        padding: ms(12),
        gap: ms(12),
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    container: {
        padding: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        borderWidth: ms(1),
        borderRadius: ms(15),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
    },
    icon: {
        width: ms(40),
        height: ms(40),
        flexShrink: 0,
        borderRadius: ms(11),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
    },
    copy: {
        flex: 1,
    },
    title: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        // textTransform: 'uppercase',
    },
    description: {
        marginTop: ms(3),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
        lineHeight: ms(13),
    },
});
