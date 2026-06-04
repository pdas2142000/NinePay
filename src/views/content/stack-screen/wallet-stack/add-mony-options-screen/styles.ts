import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const AddMoneyOptionsStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        paddingHorizontal: ms(16),
    },
    np_wrapper: {},
    np_wallet_options_box: {
        gap: ms(15),
        marginTop: ms(25),
    },

    np_info_list: {
        backgroundColor: colors.np_primary + '08',
        borderRadius: ms(15),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        padding: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_list_left_box: {
        gap: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_list_right_box: {
        flexShrink: 1,
        gap: ms(3),
    },
    np_list_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(12),
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_list_title: {
        color: colors.np_text,
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
    },
    np_list_description: {
        color: colors.np_primary,
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_list_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        backgroundColor: colors.np_primary + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(100),
        paddingHorizontal: ms(5),
        alignSelf: 'flex-start',
    },
    np_action_modal: {
        padding: ms(16),
        gap: ms(12),
    },

    np_modal_title: {
        fontSize: ms(18),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },

    np_modal_desc: {
        fontSize: ms(15),
        lineHeight: ms(22),
        fontFamily: fonts.Font_500,
        color: colors.np_primary,
    },

    np_section_title: {
        marginTop: ms(8),
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },

    np_bullet: {
        fontSize: ms(14),
        lineHeight: ms(22),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
    },
});
