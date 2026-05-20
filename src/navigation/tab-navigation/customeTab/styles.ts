import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const CustomTabstyles = StyleSheet.create({
    as_main_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        backgroundColor: colors.np_white,
        height: ms(55),
        // marginHorizontal: ms(15),
        // marginBottom: ms(10),
        // borderRadius: ms(22),
        paddingHorizontal: ms(5),
        shadowColor: fonts.Font_500,
        shadowOffset: {
            width: 0,
            height: -4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 10,

        elevation: 15,
    },
    as_content_box: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    as_button_text: {
        fontSize: ms(11),
        marginTop: ms(4),
    },
    as_center_btn_wrapper: {
        top: -28,
    },
    as_center_btn: {
        width: ms(45),
        height: ms(45),
        borderRadius: ms(10),
        backgroundColor: colors.np_primary,
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ rotate: '-45deg' }],
        shadowColor: colors.np_primary,
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    as_center_btn_icon: {
        transform: [{ rotate: '45deg' }],
    },
});
