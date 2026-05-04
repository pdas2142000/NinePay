/**React Imports */
import { Dimensions, StyleSheet } from 'react-native';

/*Local Import*/
import { colors, fonts, ms, spacing } from '../../../theme';

const { height } = Dimensions.get('window');

export const WelcomeScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_content: {
        flex: 1,
        padding: spacing.lg,
    },
    np_image_box: {
        width: '100%',
        height: height * 0.6,
        marginTop: ms(20),
    },
    np_image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    np_stater_text_container: {
        gap: ms(10),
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
    },
    np_btn: {
        borderWidth: ms(1),
        borderColor: colors.np_white,
        borderStyle: 'solid',
        borderRadius: ms(5),
        paddingVertical: ms(7),
        paddingHorizontal: ms(15),
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        marginTop: ms(8),
    },
    np_btn_text: {
        fontFamily: fonts.Font_500,
        fontSize: ms(15),
        color: colors.np_white,
    },
});
