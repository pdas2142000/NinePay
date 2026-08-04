import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const AccountQRDetailsContentstyles = StyleSheet.create({
    np_header_text: {
        textAlign: 'center',
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
    },
    np_qr_info_box: {
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(15),
        marginTop: ms(20),
    },
    np_bank_info_header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        padding: ms(10),
    },
    np_image_box: {
        width: ms(50),
        height: ms(50),
        borderRadius: ms(100),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
    },
    np_bank_details: {
        gap: ms(2),
    },
    np_bank_name: {
        color: colors.np_text,
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
    },
    np_account_type: {
        color: colors.np_text + '80',
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_verified_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        alignSelf: 'center',
    },
    np_verified_text: {
        color: colors.np_text + '80',
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_qr_box: {
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(15),
        width: ms(230),
        height: ms(230),
        alignSelf: 'center',
        overflow: 'hidden',
        padding: ms(10),
        marginTop: ms(10),
    },
    np_devider: {
        height: ms(1),
        backgroundColor: colors.np_primary + '0D',
    },
    np_account_header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: ms(10),
    },

    np_copy_button: {
        width: ms(35),
        height: ms(35),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(100),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
    },
    np_qr_footer: {
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
        borderRadius: ms(15),
        marginTop: ms(16),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(10),
        padding: ms(10),
    },
    np_qr_footer_text: {
        color: colors.np_primary,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        lineHeight: ms(18),
    },
    np_status_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_status_value_box: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_status_lable: {
        color: colors.np_primary,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },
    np_status_value: {
        color: colors.np_text,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
});
