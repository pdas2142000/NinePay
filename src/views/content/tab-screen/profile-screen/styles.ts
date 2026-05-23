import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const ProfileScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
    },
    mw_container: {
        flex: 1,
        backgroundColor: colors.np_background,
        paddingHorizontal: ms(16),
    },
    mw_content: {
        paddingTop: ms(20),
    },
    mw_back_button: {
        width: ms(35),
        aspectRatio: 1,
        backgroundColor: colors.np_primary + '12',
        borderRadius: ms(8),
        alignItems: 'center',
        justifyContent: 'center',
    },
    mw_profile_info_container: {
        marginTop: ms(20),
        gap: ms(25),
    },
    mw_profile_banner: {
        width: '100%',
        padding: ms(8),
        backgroundColor: colors.np_white,
        elevation: 3,
        shadowColor: colors.np_primary + '59',
        borderRadius: ms(15),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(15),
    },
    mw_profile_image: {
        width: ms(80),
        aspectRatio: 1,
        borderRadius: ms(100),
        elevation: 3,
        shadowColor: colors.np_primary + '59',
        backgroundColor: colors.np_white,
    },
    mw_profile_info: {
        gap: ms(2),
    },
    mw_profile_name: {
        fontSize: ms(17),
        fontFamily: fonts.Font_700,
        color: colors.np_primary,
        textTransform: 'capitalize',
    },
    mw_profile_email: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_gray,
    },
});
