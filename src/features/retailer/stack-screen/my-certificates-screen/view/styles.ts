/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const MyCertificatesScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_content: {
        flex: 1,
    },
    np_notice: {
        marginBottom: ms(24),
    },
    np_section_heading: {
        marginBottom: ms(12),
    },
    np_box_button: {
        width: ms(34),
        height: ms(34),
        borderRadius: ms(11),
        backgroundColor: colors.np_primary + '0A',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    np_type_badge: {
        paddingHorizontal: ms(7),
        paddingVertical: ms(3),
        borderRadius: ms(8),
        backgroundColor: colors.np_primary + '0A',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_type_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_700,
        fontSize: ms(8.5),
        letterSpacing: ms(0.3),
    },
    np_state_container: {
        minHeight: ms(180),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ms(24),
        gap: ms(8),
    },
    np_error_state: {
        minHeight: ms(220),
    },
});
