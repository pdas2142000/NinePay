/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, headingFonts, ms } from '@theme';

export const TransactionHistoryScreenStyles = StyleSheet.create({
    np_content: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(24),
    },
    np_detail_wrapper: {
        gap: ms(16),
    },
    np_receipt: {
        flex: 0,
        gap: ms(14),
        backgroundColor: colors.np_background,
    },
    np_brand_header: {
        height: ms(48),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_brand_logo: {
        width: ms(82),
        height: ms(38),
    },
    np_status_card: {
        height: ms(330),
        position: 'relative',
        overflow: 'hidden',
        alignItems: 'center',
        paddingHorizontal: ms(18),
        paddingTop: ms(16),
        paddingBottom: ms(20),
        borderRadius: ms(18),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_image_box: {
        width: ms(92),
        height: ms(92),
        overflow: 'hidden',
    },
    np_type_badge: {
        marginTop: ms(2),
        height: ms(25),
        paddingHorizontal: ms(9),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        borderRadius: ms(20),
    },
    np_type_dot: {
        width: ms(5),
        height: ms(5),
        borderRadius: ms(5),
    },
    np_type_text: {
        fontFamily: fonts.Font_700,
        fontSize: ms(9),
        letterSpacing: ms(0.35),
    },
    np_status_text: {
        marginTop: ms(9),
        color: colors.np_text,
        fontFamily: headingFonts.Font_600,
        fontSize: ms(21),
        textAlign: 'center',
    },
    np_status_subtext: {
        marginTop: ms(4),
        maxWidth: ms(285),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
        lineHeight: ms(17),
        textAlign: 'center',
    },
    np_amount_box: {
        marginTop: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_amount_text: {
        fontFamily: fonts.Font_700,
        fontSize: ms(29),
        lineHeight: ms(35),
    },
    np_date_box: {
        marginTop: ms(5),
        paddingHorizontal: ms(12),
        paddingVertical: ms(4),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '08',
    },
    np_date_text: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(10.5),
    },
    np_overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: ms(330),
        zIndex: 2,
    },
    np_details_card: {
        overflow: 'hidden',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_details_heading: {
        minHeight: ms(48),
        paddingHorizontal: ms(13),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(9),
        backgroundColor: colors.np_primary + '05',
        borderBottomWidth: 1,
        borderBottomColor: colors.np_primary + '0D',
    },
    np_heading_accent: {
        width: ms(3),
        height: ms(22),
        borderRadius: ms(3),
        backgroundColor: colors.np_primary,
    },
    np_details_title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
    np_account_header: {
        minHeight: ms(56),
        paddingHorizontal: ms(13),
        paddingVertical: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(16),
    },
    np_status_label: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },
    np_status_value: {
        flex: 1,
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        textAlign: 'right',
    },
    np_remarks_container: {
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: ms(6),
    },
    np_remarks_value: {
        width: '100%',
        textAlign: 'left',
        lineHeight: ms(18),
    },
    np_divider: {
        height: 1,
        backgroundColor: colors.np_primary + '0D',
    },
    np_help_heading: {
        marginTop: ms(4),
    },
    np_contact_box: {
        gap: ms(10),
    },
});
