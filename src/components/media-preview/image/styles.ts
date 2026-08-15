/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ImageContentStyles = StyleSheet.create({
    wrapper: {
        width: '100%',
        gap: ms(10),
    },
    mediaLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(6),
    },
    statusDot: {
        width: ms(6),
        height: ms(6),
        borderRadius: ms(3),
        backgroundColor: colors.np_primary,
    },
    mediaLabel: {
        color: colors.np_text + '8A',
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
    },
    container: {
        width: '100%',
        height: ms(300),
        padding: ms(8),
        borderRadius: ms(16),
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '05',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    emptyBox: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ms(24),
    },
    emptyTitle: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
    },
    emptyText: {
        marginTop: ms(5),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
        lineHeight: ms(14),
        textAlign: 'center',
    },
});
