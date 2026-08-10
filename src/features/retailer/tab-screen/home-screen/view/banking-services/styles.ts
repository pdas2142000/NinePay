import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const BankingServicesStyles = StyleSheet.create({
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
        marginBottom: ms(16),
    },
    np_view_all_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
});
