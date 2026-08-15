/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, headingFonts, ms } from '@theme';

export const ThankYouScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        padding: ms(16),
        backgroundColor: colors.np_background,
    },
    np_content: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_anim_box: {
        width: ms(200),
        height: ms(200),
        overflow: 'hidden',
        // backgroundColor: 'red',
    },
    np_animation: {
        width: '100%',
        height: '100%',
    },
    np_text_box: {
        marginTop: ms(-5),
    },
    np_text: {
        fontSize: ms(20),
        textAlign: 'center',
        fontFamily: headingFonts.Font_600,
        color: colors.np_text,
    },
    np_sub_text: {
        fontSize: ms(14),
        textAlign: 'center',
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        marginTop: ms(5),
        lineHeight: ms(17),
    },

    /**
     * Pan verify screen
     */
    np_icon_box: {
        width: ms(80),
        height: ms(80),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        alignSelf: 'center',
    },
    np_overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_verifacation_box: {
        backgroundColor: colors.np_primary + '1A',
        borderRadius: ms(10),
        borderWidth: ms(1.5),
        borderColor: colors.np_primary,
        borderStyle: 'dashed',
        marginTop: ms(20),
        paddingVertical: ms(15),
        paddingHorizontal: ms(35),
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        marginBottom: ms(30),
    },
    np_verifacation_text: {
        color: colors.np_primary,
        fontFamily: headingFonts.Font_500,
        fontSize: ms(32),
        textTransform: 'uppercase',
        letterSpacing: ms(4),
        textAlign: 'center',
        marginBottom: ms(-8),
    },
    np_overflow_box: {
        ...StyleSheet.absoluteFill,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_anim_box_pan: {
        width: ms(50),
        height: ms(50),
        borderRadius: ms(100),
        overflow: 'hidden',
        position: 'relative',
        top: ms(-30),
    },
    np_naim_left: {
        left: ms(-15),
        transform: [{ rotate: '-45deg' }],
    },
    np_naim_right: {
        right: ms(-19),
        transform: [{ rotate: '45deg' }],
    },
});
