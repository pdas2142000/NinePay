import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const TrackRequestScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(15),
        gap: ms(15),
    },
    np_content: {
        backgroundColor: colors.np_primary + '08',
        borderRadius: ms(15),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        padding: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(5),
    },
    np_filter_button: {
        backgroundColor: colors.np_error + '0D',
        borderColor: colors.np_error + '0D',
    },
    np_empty_container: {
        marginTop: ms(-30),
    },
    np_empty_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        lineHeight: ms(20),
        textAlign: 'center',
    },
});
