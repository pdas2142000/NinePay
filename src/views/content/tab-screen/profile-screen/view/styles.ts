import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const ProfileScreenStyles = StyleSheet.create({
    np_content: {
        flex: 1,
        paddingHorizontal: ms(16),
        paddingBottom: ms(15),
    },
    np_profile_banner: {
        width: '100%',
        height: ms(160),
        borderRadius: ms(15),
        marginTop: ms(14),
        overflow: 'hidden',
        backgroundColor: colors.np_primary,
    },
    np_profile_banner_image: {
        flex: 1,
    },
    np_banner_top: {
        width: '100%',
        height: '65%',
        paddingHorizontal: ms(16),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(12),
    },
    np_banner_bottom: {
        width: '100%',
        height: '35%',
        backgroundColor: 'rgba(1, 1, 62, 0.69)',
        paddingHorizontal: ms(16),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_shop_info_wrapper: {
        gap: ms(4),
    },
    np_profile_image: {
        width: ms(70),
        height: ms(70),
        borderRadius: ms(100),
        backgroundColor: colors.np_white + '26',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: ms(1),
        borderColor: colors.np_secondary,
        overflow: 'hidden',
    },
    np_profile_info_container: {
        gap: ms(4),
    },
    np_profile_name: {
        fontSize: ms(17),
        fontFamily: fonts.Font_600,
        color: colors.np_white,
        textTransform: 'capitalize',
    },
    np_profile_email: {
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        color: colors.np_white + 'cc',
    },
    np_shop_info_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_shop_name: {
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        color: colors.np_white,
    },
    np_status_container: {
        borderRadius: ms(100),
        paddingVertical: ms(6),
        paddingHorizontal: ms(12),
        flexDirection: 'row',
        gap: ms(8),
        alignItems: 'center',
        borderWidth: ms(1),
        backgroundColor: colors.np_green + '80',
        borderColor: colors.np_green_light + '80',
    },
    np_status_text: {
        color: colors.np_white,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        textTransform: 'capitalize',
    },
    np_menu_container: {
        marginTop: ms(30),
        gap: ms(16),
        flexGrow: 1,
        marginBottom: ms(10),
    },
    np_app_version_text: {
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        textAlign: 'center',
    },
});
