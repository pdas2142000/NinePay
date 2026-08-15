/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const InstructionContentStyles = StyleSheet.create({
    container: {
        gap: ms(16),
    },
    introCard: {
        minHeight: ms(58),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        padding: ms(12),
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(15),
        backgroundColor: colors.np_primary + '05',
    },
    introAccent: {
        width: ms(4),
        alignSelf: 'stretch',
        borderRadius: ms(4),
        backgroundColor: colors.np_primary,
    },
    description: {
        flex: 1,
        color: colors.np_text,
        fontSize: ms(11),
        lineHeight: ms(16),
        fontFamily: fonts.Font_500,
    },
    section: {
        gap: ms(9),
    },
    sectionTitle: {
        color: colors.np_primary_dark,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },
    listCard: {
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(15),
        backgroundColor: colors.np_white,
    },
    itemRow: {
        minHeight: ms(42),
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: ms(9),
        paddingHorizontal: ms(12),
        paddingVertical: ms(10),
    },
    bullet: {
        width: ms(6),
        height: ms(6),
        flexShrink: 0,
        marginTop: ms(5),
        borderRadius: ms(3),
        backgroundColor: colors.np_primary,
    },
    itemText: {
        flex: 1,
        color: colors.np_text + 'CC',
        fontSize: ms(10.5),
        lineHeight: ms(15),
        fontFamily: fonts.Font_500,
    },
    divider: {
        height: ms(1),
        marginLeft: ms(27),
        backgroundColor: colors.np_primary + '0D',
    },
});
