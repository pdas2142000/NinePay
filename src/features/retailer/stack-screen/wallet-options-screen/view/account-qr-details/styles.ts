/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const AccountQRDetailsContentstyles = StyleSheet.create({
    np_container: {
        paddingBottom: ms(2),
    },
    np_header_text: {
        color: colors.np_text,
        textAlign: 'center',
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
    },
    np_header_description: {
        marginTop: ms(5),
        paddingHorizontal: ms(16),
        color: colors.np_text + '80',
        textAlign: 'center',
        fontSize: ms(10.5),
        lineHeight: ms(15),
        fontFamily: fonts.Font_500,
    },
    np_qr_info_box: {
        overflow: 'hidden',
        marginTop: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_bank_info_header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(8),
        padding: ms(12),
    },
    np_bank_identity: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_image_box: {
        width: ms(44),
        height: ms(44),
        flexShrink: 0,
        overflow: 'hidden',
        padding: ms(3),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(13),
        backgroundColor: colors.np_primary + '08',
    },
    np_bank_details: {
        flex: 1,
        minWidth: 0,
        gap: ms(2),
    },
    np_bank_name: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },
    np_account_type: {
        color: colors.np_text + '80',
        fontSize: ms(10.5),
        fontFamily: fonts.Font_500,
    },
    np_verified_box: {
        flexShrink: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        paddingHorizontal: ms(7),
        paddingVertical: ms(4),
        borderWidth: 1,
        borderColor: colors.np_green + '1A',
        borderRadius: ms(20),
        backgroundColor: colors.np_green + '0D',
    },
    np_verified_text: {
        color: colors.np_green,
        fontSize: ms(8.5),
        fontFamily: fonts.Font_600,
    },
    np_qr_box: {
        width: ms(220),
        height: ms(220),
        alignSelf: 'center',
        overflow: 'hidden',
        marginTop: ms(8),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_primary + '04',
    },
    np_devider: {
        height: ms(1),
        backgroundColor: colors.np_primary + '0D',
    },
    np_qr_devider: {
        height: ms(1),
        marginTop: ms(16),
        backgroundColor: colors.np_primary + '0D',
    },
    np_account_header: {
        minHeight: ms(58),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
    },
    np_copy_button: {
        width: ms(32),
        height: ms(32),
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
    },
    np_qr_notice: {
        marginTop: ms(12),
    },
});
