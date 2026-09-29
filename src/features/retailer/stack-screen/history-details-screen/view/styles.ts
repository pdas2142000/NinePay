/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const HistoryDetailsScreenStyles = StyleSheet.create({
    np_filter_container: {
        padding: ms(16),
    },
    np_content_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(10),
    },
    np_image_box: { width: ms(96), height: ms(35) },
    np_header_actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_search_bar: {
        flex: 1,
        height: ms(43),
        borderRadius: ms(13),
    },
    np_history_list: {
        paddingBottom: ms(24),
    },
    np_amount_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(2),
    },
    np_amount_text: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
    },
    np_type_placeholder: {
        minHeight: ms(180),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_type_placeholder_text: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        textAlign: 'center',
    },
});
