/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const NoticeCardStyles = StyleSheet.create({
    container: {
        padding: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        borderRadius: ms(15),
        backgroundColor: colors.np_primary + '05',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    icon: {
        width: ms(34),
        height: ms(34),
        flexShrink: 0,
        borderRadius: ms(11),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white,
    },
    copy: {
        flex: 1,
    },
    title: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
    description: {
        marginTop: ms(3),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
        lineHeight: ms(13),
    },
});
