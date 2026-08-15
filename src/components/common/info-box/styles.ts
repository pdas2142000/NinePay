/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const InfoBoxStyles = StyleSheet.create({
    np_info_label: {
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        color: colors.np_text,
        textTransform: 'capitalize',
        textAlign: 'center',
        paddingVertical: ms(2),
    },
    np_info_value: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        color: colors.np_text,
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    np_info_wrapper: {
        overflow: 'hidden',
        borderRadius: ms(15),
        borderWidth: ms(1),
        borderColor: colors.np_text + '1A',
        flex: 1,
    },
    np_info_inner: {
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '08',
        alignItems: 'center',
        borderBottomWidth: ms(1),
        borderColor: colors.np_primary + '08',
    },
    np_info_box: {
        backgroundColor: colors.np_white,
        alignItems: 'center',
        padding: ms(5),
    },
});
