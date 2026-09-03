import { StyleSheet } from 'react-native';

import { colors, fonts, ms } from '@theme';

export const RequestListCardStyles = StyleSheet.create({
    np_request_card: {
        minHeight: ms(94),
        padding: ms(12),
        gap: ms(11),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_card_top_row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(8),
    },
    np_category_row: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(9),
    },
    np_type_badge: {
        maxWidth: '48%',
        paddingHorizontal: ms(8),
        paddingVertical: ms(4),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '08',
    },
    np_type_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        letterSpacing: ms(0.25),
    },
    np_date_text: {
        flexShrink: 0,
        color: colors.np_text + '66',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
    },
    np_card_body: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_request_copy: { flex: 1, minWidth: 0 },
    np_request_reference: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
    },
    np_request_hint: {
        marginTop: ms(4),
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
    np_card_action: {
        flexShrink: 0,
        alignItems: 'flex-end',
        gap: ms(7),
    },
    np_direction_box: {
        width: ms(25),
        height: ms(25),
        borderRadius: ms(9),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
    },
});
