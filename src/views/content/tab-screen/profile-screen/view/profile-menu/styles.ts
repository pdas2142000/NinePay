import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../../theme';

export const ProfileMenuStyles = StyleSheet.create({
    np_profile_details: {
        width: '100%',
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        borderWidth: ms(1),
        borderColor: colors.np_text + '26',
    },
    np_profile_details_text: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        paddingHorizontal: ms(10),
        paddingTop: ms(5),
    },
    np_profile_btn: {
        paddingHorizontal: ms(10),
        paddingVertical: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_profile_btn_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_profile_btn_text: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    np_direction_box: {
        width: ms(22),
        height: ms(22),
        borderRadius: ms(100),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_profile_line: {
        width: '100%',
        height: ms(1),
        backgroundColor: colors.np_text + '14',
        alignSelf: 'center',
    },
    np_denger_text: {
        color: colors.np_error,
    },
    np_denger: {
        borderColor: colors.np_error + '26',
    },
    np_denger_line: {
        backgroundColor: colors.np_error + '14',
    },
});
