import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const ProfileMenuStyles = StyleSheet.create({
    mw_profile_details: {
        width: '100%',
        backgroundColor: colors.np_white,
        elevation: 3,
        shadowColor: colors.np_primary + '59',
        borderRadius: ms(15),
        padding: ms(8),
    },
    mw_profile_details_text: {
        fontSize: ms(15),
        fontFamily: fonts.Font_700,
        color: colors.np_primary + '59',
    },
    mw_profile_btn: {
        marginTop: ms(5),
        paddingHorizontal: ms(8),
        paddingVertical: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    mw_profile_btn_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    mw_profile_btn_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_700,
        color: colors.np_primary,
    },
    mw_direction_box: {
        width: ms(22),
        aspectRatio: ms(1),
        borderRadius: ms(100),
        backgroundColor: '#e9e9e9',
        borderColor: colors.np_gray + '17',
        alignItems: 'center',
        justifyContent: 'center',
    },
    mw_profile_line: {
        width: '97%',
        height: ms(1),
        backgroundColor: colors.np_gray + '12',
        alignSelf: 'center',
    },
});
