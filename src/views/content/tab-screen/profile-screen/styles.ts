import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const ProfileScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_scroll_view_container: {
        flexGrow: 1,
        paddingBottom: ms(50),
    },
    np_content: {
        flex: 1,
        paddingHorizontal: ms(16),
    },
    np_title: {
        fontSize: ms(18),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
        marginTop: ms(16),
    },
    np_profile_banner: {
        width: '100%',
        height: ms(160),
        borderRadius: ms(15),
        marginTop: ms(16),
        overflow: 'hidden',
        backgroundColor: colors.np_primary,
        elevation: 8, // for Android shadow
        shadowColor: colors.np_black, // for iOS shadow
        shadowOffset: { width: 0, height: 2 }, // for iOS shadow
        shadowOpacity: 0.25, // for iOS shadow
        shadowRadius: 3.84, // for iOS shadow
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
        backgroundColor: colors.np_white + '80',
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
        fontSize: ms(10),
    },
    np_menu_container: {
        marginTop: ms(30),
        gap: ms(16),
    },

    modalContent: {
        padding: ms(16),
    },

    modalTitle: {
        fontSize: ms(15),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
        textAlign: 'center',
    },

    modalDescription: {
        fontSize: ms(12),
        color: colors.np_text + 'CC',
        fontFamily: fonts.Font_500,
        textAlign: 'center',
        marginTop: ms(10),
        lineHeight: ms(15),
    },

    modalButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: ms(24),
        gap: ms(12),
    },

    cancelButton: {
        flex: 1,
        height: ms(45),
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        backgroundColor: colors.np_text + '0D',
        borderRadius: ms(100),
        justifyContent: 'center',
        alignItems: 'center',
    },

    cancelButtonText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },

    actionButton: {
        flex: 1,
        height: ms(45),
        borderRadius: ms(100),
        justifyContent: 'center',
        alignItems: 'center',
    },

    actionButtonText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_white,
    },
});
