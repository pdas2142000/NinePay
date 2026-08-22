/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const DetailsHistoryScreenStyles = StyleSheet.create({
    np_content: {
        paddingHorizontal: ms(16),
        paddingTop: ms(18),
        paddingBottom: ms(28),
        gap: ms(14),
    },
    np_info_card: {
        padding: ms(18),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_info_title: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
    },
    np_info_description: {
        marginTop: ms(6),
        color: colors.np_text + '99',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
        lineHeight: ms(17),
    },
    np_empty_text: {
        marginTop: ms(18),
        paddingTop: ms(14),
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '0D',
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
        textAlign: 'center',
    },
});
