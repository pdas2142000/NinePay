import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const ListHeaderStyles = StyleSheet.create({
    np_container: {
        borderRadius: ms(13),
        overflow: 'hidden',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.75)',
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 24px rgba(107, 114, 255, 0.10)',
        paddingHorizontal: ms(8),
        paddingVertical: ms(5),
    },
    np_header: {
        marginLeft: ms(2),
    },
    np_title: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary_dark,
        lineHeight: ms(20),
    },

    np_subTitle: {
        fontSize: ms(12),
        color: colors.np_primary + '80',
        fontFamily: fonts.Font_500,
    },

    np_button: {
        paddingLeft: ms(10),
        paddingRight: ms(5),
        paddingVertical: ms(5),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_btn_border: {
        borderWidth: 1,
        borderColor: colors.np_primary + '1A',
    },

    np_buttonText: {
        color: colors.np_white,
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
    },
    np_change_btn_text_color: {
        color: colors.np_primary,
        fontFamily: fonts.Font_700,
    },

    // Background Decoration
    np_circleOne: {
        position: 'absolute',
        right: -40,
        top: -40,
        width: 90,
        height: 90,
        borderRadius: 110,
        backgroundColor: 'rgba(114, 119, 255, 0.10)',
    },

    np_circleTwo: {
        position: 'absolute',
        right: 155,
        bottom: -90,
        width: 200,
        height: 200,
        borderRadius: 110,
        backgroundColor: 'rgba(114,119,255,0.05)',
    },
});
