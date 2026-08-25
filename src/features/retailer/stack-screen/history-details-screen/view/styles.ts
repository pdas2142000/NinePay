/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const HistoryDetailsScreenStyles = StyleSheet.create({
    np_content_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(10),
    },
    np_image_box: { width: ms(96), height: ms(35) },
    np_search_bar: {
        height: ms(43),
        borderRadius: ms(13),
    },
    np_filter_coming_soon: {
        paddingVertical: ms(24),
        color: colors.np_text + '99',
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        textAlign: 'center',
    },
    np_history_list: {
        gap: ms(12),
        paddingBottom: ms(24),
    },
    np_service_icon: {
        width: ms(25),
        height: ms(25),
    },
    np_status_badge: {
        paddingHorizontal: ms(7),
        paddingVertical: ms(3),
        borderRadius: ms(8),
    },
    np_status_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(8),
    },
    np_date_text: {
        marginTop: ms(4),
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
    np_amount_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(2),
    },
    np_amount_text: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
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
