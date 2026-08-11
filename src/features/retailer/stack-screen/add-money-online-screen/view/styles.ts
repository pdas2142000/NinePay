import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const AddMoneyOnlineStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
    },
    np_deposit_form: {
        marginTop: ms(20),
        marginBottom: ms(-10),
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.12)',
        padding: ms(11),
        gap: ms(15),
    },
    np_form_box: {
        gap: ms(10),
    },
    np_form_content_box: {
        flexGrow: 1,
    },
    np_button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_button_text: {
        color: colors.np_white,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },
    np_button_text_box: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    /**
     * Quick Amount button
     */
    np_amountContainer: {
        flexDirection: 'row',
        gap: ms(8),
    },
    np_amountCard: {
        flex: 1,
        height: ms(35),
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: ms(3),
    },
    np_amountText: {
        fontSize: ms(12),
        fontFamily: fonts.Font_700,
        color: colors.np_primary,
    },

    // gitway choose box
    np_gitway_box: {
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.12)',
        marginTop: ms(30),
        overflow: 'hidden',
    },
    np_gitway_content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 1,
        paddingHorizontal: ms(12),
        paddingVertical: ms(10),
        borderBottomWidth: ms(1),
        borderBottomColor: colors.np_primary + '0D',
    },
    np_gitway_content_box: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(12),
        minWidth: 0,
    },
    np_gitway_image_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(100),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
    },
    np_gitway_image: {
        width: '60%',
        height: '60%',
    },
    np_gitway_text_box: {
        flex: 1,
        flexShrink: 1,
        minWidth: 0,
    },
    np_gitway_header: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    np_gitway_sub_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(6),
        flexWrap: 'nowrap',
    },
    np_gitway_title: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_gitway_subtitle: {
        flexShrink: 1,
        fontSize: ms(10),
        fontFamily: fonts.Font_600,
        color: colors.np_text + '80',
        marginTop: ms(1),
    },
    np_gitway_right_box: {
        flexShrink: 0,
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_gitway_change_text: {
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        marginTop: ms(-2),
    },
    np_gitway_info: {
        paddingHorizontal: ms(12),
        paddingVertical: ms(8),
        backgroundColor: colors.np_primary + '08',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_gitway_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_gitway_info_text: {
        fontSize: ms(11),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_gitway_authenticate_text: {
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        color: colors.np_green,
    },
    np_methord_box: {
        padding: ms(16),
        gap: ms(12),
    },
    np_methord_image: {
        width: '80%',
        height: '80%',
    },
});
