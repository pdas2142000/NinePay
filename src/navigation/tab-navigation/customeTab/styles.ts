import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const CustomTabstyles = StyleSheet.create({
    as_main_wrapper: {
        justifyContent: 'space-around',
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: colors.np_white,
        height: ms(55),
        paddingHorizontal: ms(4),
        shadowColor: colors.np_black,
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 12,
    },

    as_content_box: {
        minHeight: ms(35),
        minWidth: ms(45),
        paddingHorizontal: ms(7),
        borderRadius: ms(30),

        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',

        overflow: 'visible',
    },

    as_active_tab: {
        backgroundColor: colors.np_secondary,
        // borderWidth: ms(0.8),
        // borderColor: colors.np_primary + '26',
    },

    label_container: {
        overflow: 'hidden',
        marginLeft: ms(7),
    },

    as_button_text: {
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        textTransform: 'capitalize',
    },
});
