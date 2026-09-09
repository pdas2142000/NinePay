/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const NinepayPaymentServiceScreenStyles = StyleSheet.create({
    np_step_label: {
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        fontSize: ms(10),
    },
    np_step_content: {
        gap: ms(10),
        paddingTop: ms(10),
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '0D',
    },
    np_step_badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: ms(9),
        paddingVertical: ms(4),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '0D',
    },
    np_step_progress: { flexDirection: 'row', gap: ms(5) },
    np_step_segment: {
        flex: 1,
        height: ms(4),
        borderRadius: ms(4),
        backgroundColor: colors.np_primary + '14',
    },
    np_step_segment_active: { backgroundColor: colors.np_primary },
    np_denomination_row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_quantity: {
        width: ms(90),
        borderWidth: 1,
        borderColor: colors.np_primary + '20',
        borderRadius: ms(10),
        padding: ms(10),
        color: colors.np_text,
    },
    np_exit_content: { padding: ms(16), gap: ms(14) },
    np_exit_message: {
        textAlign: 'center',
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        lineHeight: ms(20),
    },
    np_employee_input: {
        marginBottom: 0,
    },
    np_footer: {
        padding: ms(12),
        backgroundColor: colors.np_white,
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.25)',
    },
    np_fields: {
        marginTop: ms(16),
        padding: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_employee_section: {
        marginTop: ms(24),
        gap: ms(12),
    },
    np_verified: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(7),
        paddingHorizontal: ms(10),
        paddingVertical: ms(6),
        borderRadius: ms(20),
        backgroundColor: colors.np_green_light + '1A',
    },
    np_verified_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_green,
    },
    np_employee_card: {
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        padding: ms(14),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        gap: ms(14),
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_employee_identity: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(12),
        paddingBottom: ms(14),
        borderBottomWidth: 1,
        borderBottomColor: colors.np_primary + '0D',
    },
    np_employee_avatar: {
        width: ms(58),
        height: ms(62),
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '0A',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_employee_copy: { flex: 1, gap: ms(5) },
    np_employee_name: {
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
        color: colors.np_text,
    },
    np_employee_role: {
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
        color: colors.np_text + '99',
    },
    np_employee_grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: ms(14),
    },
    np_employee_field: { width: '48%', gap: ms(5) },
    np_employee_label_row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_employee_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(2),
        backgroundColor: colors.np_primary + 'A6',
    },
    np_employee_label: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_text + '73',
    },
    np_employee_value: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12.5),
        color: colors.np_text,
    },
});
