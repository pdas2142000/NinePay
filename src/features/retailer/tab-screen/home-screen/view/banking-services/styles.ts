import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const BankingServicesStyles = StyleSheet.create({
    np_section: {
        marginTop: ms(6),
        marginBottom: ms(10),
    },
    np_heading: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
    np_heading_container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(16),
        marginBottom: ms(14),
    },
    np_heading_left: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_heading_accent: {
        width: ms(4),
        height: ms(18),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary,
    },
    np_view_all_button: {
        paddingHorizontal: ms(10),
        paddingVertical: ms(5),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '0D',
    },
    np_view_all_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
    },
});
