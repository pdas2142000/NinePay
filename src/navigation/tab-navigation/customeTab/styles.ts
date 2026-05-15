import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const CustomTabstyles = StyleSheet.create({
    as_main_wrapper: {
        justifyContent: 'space-around',
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: colors.np_white,
        height: ms(48),
        zIndex: 1000,
        borderTopWidth: ms(0.5),
        borderTopColor: colors.np_gray + '1A',
    },
    as_button_text: {
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        textTransform: 'capitalize',
    },
    as_img_box: {
        width: ms(50),
        aspectRatio: 1 / 0.3,
        marginBottom: ms(3),
        marginTop: ms(2),
    },
    as_content_box: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: ms(5),
    },
    as_img: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    as_active_icon_box: {
        backgroundColor: '#98a7db8a',
    },
    as_setting_box: {
        width: ms(40),
        height: ms(40),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(20),
    },
});
