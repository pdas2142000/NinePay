/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const WalletActiveRequestStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ms(16),
    },
    np_description_box: {
        marginTop: ms(10),
        gap: ms(5),
    },
    np_title: {
        fontSize: ms(16),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
        textAlign: 'center',
    },
    np_animation_box: {
        width: ms(200),
        height: ms(200),
        overflow: 'hidden',
    },
    description: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        textAlign: 'center',
        lineHeight: ms(20),
    },
});
