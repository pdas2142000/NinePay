import { StyleSheet } from 'react-native';
import { colors, ms } from '@theme';

export const ProfileChangePasswordScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_section_heading: {
        marginTop: ms(22),
        marginBottom: ms(12),
    },
    np_form_card: {
        padding: ms(12),
        gap: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },

    np_footer: {
        paddingTop: ms(10),
        paddingHorizontal: ms(16),
        backgroundColor: colors.np_white,
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.2)',
    },
});
