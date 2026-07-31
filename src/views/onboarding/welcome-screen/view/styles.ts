/**React Imports */
import { Dimensions, StyleSheet } from 'react-native';

/*Local Import*/
const { height } = Dimensions.get('window');
import { colors, fonts, ms, spacing } from '../../../../theme';

export const WelcomeScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_content: {
        flex: 1,
        padding: spacing.md,
    },
    np_image_box: {
        width: '100%',
        height: height * 0.58,
        marginTop: ms(20),
    },
    np_image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    np_stater_header: {
        fontFamily: fonts.Font_700,
        color: colors.np_white,
        fontSize: ms(25),
    },
    np_stater_text: {
        fontFamily: fonts.Font_400,
        fontSize: ms(14),
        color: colors.np_white,
        marginTop: ms(3),
    },
    np_btn: {
        borderWidth: ms(1),
        borderColor: colors.np_white,
        backgroundColor: colors.np_white,
        borderStyle: 'solid',
        borderRadius: ms(100),
        width: ms(130),
        height: ms(40),
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        marginTop: ms(20),
        justifyContent: 'space-between',
    },
    np_btn_text: {
        fontFamily: fonts.Font_700,
        fontSize: ms(14),
        color: colors.np_primary,
        marginLeft: ms(10),
    },
    np_btn_icon: {
        width: ms(35),
        height: ms(35),
        backgroundColor: colors.np_primary,
        borderRadius: ms(100),
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: colors.np_black,
        marginRight: ms(2),
    },
    np_content_container: {
        flexGrow: 1,
    },
    np_footer_box: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_footer_text: {
        textAlign: 'center',
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        color: colors.np_white + 'BF',
    },
});