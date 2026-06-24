import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const HistoryScreenStyles = StyleSheet.create({
    np_text: {},
    np_content_container: {
        paddingBottom: ms(50),
    },
    np_transactions_list_container: {
        flex: 1,
        marginTop: ms(20),
        paddingHorizontal: ms(16),
    },
    np_not_found_container: {
        marginTop: ms(-20),
    },
    np_filter_button: {
        backgroundColor: colors.np_error + '0D',
        borderColor: colors.np_error + '0D',
    },
    np_toggle_box: {
        flexDirection: 'row',
        backgroundColor: colors.np_text + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        borderRadius: ms(100),
        paddingHorizontal: ms(10),
        paddingVertical: ms(4),
        gap: ms(5),
        alignItems: 'center',
    },
    np_toggle_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        textAlign: 'center',
        textTransform: 'capitalize',
    },
});
