import { StyleSheet } from 'react-native';

import { colors, fonts, ms } from '@theme';

export const DetailsCommercialsStyles = StyleSheet.create({
    container: {
        padding: ms(14),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        gap: ms(12),
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(10),
    },

    headerContent: {
        flex: 1,
        minWidth: 0,
        gap: ms(2),
    },

    headerContentWrapper: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },

    headerIndicator: {
        width: ms(4),
        height: ms(28),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary,
    },

    title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        lineHeight: ms(18),
    },

    subtitle: {
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
        lineHeight: ms(14),
    },

    action: {
        flexShrink: 0,
        minHeight: ms(30),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(3),
        paddingHorizontal: ms(9),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },

    actionText: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(9),
    },

    details: {
        padding: ms(10),
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '05',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        gap: ms(10),
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(12),
    },

    grossRow: {
        paddingBottom: ms(10),
        borderBottomWidth: 1,
        borderBottomColor: colors.np_primary + '0D',
    },

    taxTotalRow: {
        paddingTop: ms(10),
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '0D',
    },

    copy: {
        flex: 1,
        minWidth: 0,
        gap: ms(2),
    },

    label: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },

    hint: {
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },

    value: {
        flexShrink: 0,
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        textAlign: 'right',
    },

    valuePositive: {
        color: colors.np_primary,
    },

    valueNegative: {
        color: colors.np_error,
    },

    taxTotalValue: {
        color: colors.np_error,
        fontFamily: fonts.Font_700,
    },

    totalRow: {
        paddingTop: ms(10),
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '14',
    },

    totalLabel: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
    },

    totalValue: {
        color: colors.np_green,
        fontFamily: fonts.Font_700,
        fontSize: ms(13),
        textAlign: 'right',
    },

    empty: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },

    error: {
        color: '#BE123C',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },
});
