import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../../theme';

export const HomeBannerStyles = StyleSheet.create({
    np_container: {
        width: '100%',
        height: ms(230),
        position: 'relative',
    },
    np_swapper_box: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.np_black + '33',
        paddingHorizontal: ms(16),
        paddingVertical: ms(12),
    },
    np_swapper_content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: ms(5),
    },
    np_swapper_header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_swapper_header_left: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: ms(5),
    },
    np_swapper_header_text: {
        color: colors.np_white,
        fontSize: ms(25),
        fontFamily: fonts.Font_600,
        marginTop: ms(-2),
    },
    np_swapper_header_icon_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_btn_box: {
        width: ms(30),
        height: ms(30),
        borderRadius: ms(8),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white + '26',
        borderColor: colors.np_white + '80',
        borderWidth: ms(1),
    },
    np_user_info_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        marginTop: ms(5),
    },
    np_reserved_text_container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(3),
    },
    np_reserved_text: {
        fontFamily: fonts.Font_500,
        color: colors.np_white,
        fontSize: ms(12),
        textAlign: 'center',
    },
    np_reserved_container: {
        backgroundColor: colors.np_orange + '80',
        borderRadius: ms(100),
        paddingHorizontal: ms(10),
        paddingVertical: ms(5),
        alignSelf: 'flex-start',
        alignItems: 'center',
        borderWidth: ms(1),
        borderColor: colors.np_orange + '80',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: ms(3),
    },
    np_status_container: {
        borderRadius: ms(100),
        paddingVertical: ms(6),
        paddingHorizontal: ms(12),
        alignSelf: 'flex-start',
        flexDirection: 'row',
        gap: ms(8),
        alignItems: 'center',
        borderWidth: ms(1),
        backgroundColor: colors.np_green + '80',
        borderColor: colors.np_green_light + '80',
    },
    np_line_box: {
        width: ms(1.5),
        height: ms(17),
        borderRadius: ms(100),
        backgroundColor: colors.np_white,
    },
    np_status_box: {
        width: ms(5),
        height: ms(7),
        borderRadius: ms(100),
        backgroundColor: colors.np_green_light,
    },
    np_status_text: {
        color: colors.np_white,
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        textTransform: 'capitalize',
    },
    np_text_container: {
        marginTop: ms(10),
    },
    np_info_text: {
        color: colors.np_white,
        fontFamily: fonts.Font_600,
        fontSize: ms(16),
    },
    np_btn: {
        borderRadius: ms(100),
        paddingVertical: ms(3),
        paddingHorizontal: ms(10),
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        justifyContent: 'center',
        backgroundColor: colors.np_white + '26',
        borderColor: colors.np_white + '80',
        borderWidth: ms(1),
    },
    np_btn_text: {
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
        color: colors.np_white,
        marginLeft: ms(5),
    },
    np_btn_icon: {
        width: ms(22),
        height: ms(22),
        backgroundColor: colors.np_white + '26',
        borderRadius: ms(100),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_wallet_not_active: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: ms(8),
    },
    np_wallet_create_info: {
        flexGrow: 1,
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    np_center: {
        textAlign: 'left',
        // lineHeight: ms(25),
        marginTop: ms(8),
    },
    np_start_btn: {
        marginTop: ms(20),
    },
    np_btn_container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: ms(15),
    },

    //test gesture

    np_arrow_container: {
        position: 'absolute',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        top: '45%',
        paddingHorizontal: ms(10),
    },

    np_arrow_btn: {
        width: ms(36),
        height: ms(36),
        borderRadius: ms(18),
        backgroundColor: '#00000055',
        justifyContent: 'center',
        alignItems: 'center',
    },

    np_indicator_container: {
        position: 'absolute',
        bottom: ms(10),
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        left: ms(20),
    },

    np_indicator: {
        width: ms(7),
        height: ms(7),
        borderRadius: ms(100),
        backgroundColor: colors.np_white + '26',
        marginHorizontal: ms(2),
    },

    np_active_indicator: {
        width: ms(13),
        backgroundColor: colors.np_white,
    },
});
