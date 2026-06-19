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
    np_list_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
    },
    np_list_left_box: {
        flexShrink: 1,
    },
    np_list_left_inner_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(4),
    },
    np_list_left_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
        textTransform: 'capitalize',
    },
    np_date: {
        fontSize: ms(13),
    },
    np_list_discription: {
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        textTransform: 'capitalize',
    },
    np_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(100),
        backgroundColor: colors.np_text + '80',
    },
    np_filter_button: {
        backgroundColor: colors.np_error + '0D',
        borderColor: colors.np_error + '0D',
    },
});
