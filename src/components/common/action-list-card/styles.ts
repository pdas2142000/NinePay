/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ActionListCardStyles = StyleSheet.create({
    container: {
        minHeight: ms(65),
        paddingHorizontal: ms(12),
        paddingVertical: ms(8),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    contentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(11),
        width: '100%',
        flexGrow: 1,
    },
    highlighted: {
        backgroundColor: colors.np_primary + '08',
        borderColor: colors.np_primary + '1F',
    },
    leading: {
        width: ms(42),
        height: ms(42),
        flexShrink: 0,
        borderRadius: ms(13),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    leadingHighlighted: {
        backgroundColor: colors.np_white,
        borderColor: colors.np_primary + '17',
    },
    copy: {
        flex: 1,
        minWidth: 0,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(7),
    },
    title: {
        flexShrink: 1,
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
    },
    titleHighlighted: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
    },
    subtitle: {
        marginTop: ms(4),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(10.5),
        lineHeight: ms(15),
    },
    meta: {
        marginLeft: 'auto',
        flexShrink: 0,
    },
    trailing: {
        flexShrink: 0,
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    stackedTrailing: {
        flexShrink: 0,
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: ms(6),
    },
    chevron: {
        width: ms(28),
        height: ms(28),
        flexShrink: 0,
        borderRadius: ms(10),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
    },
    state: {
        width: ms(16),
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
