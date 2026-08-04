import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const TrackRequestScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(15),
        gap: ms(15),
    },
    np_content_wrapper: {
        flex: 1,
        gap: ms(10),
    },
    np_list_item_box: {
        flex: 1,
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
    np_file_name_box: {
        flexShrink: 1,
    },
    np_file_name_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        color: colors.np_text,
    },
    np_file_size_text: {
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
        color: colors.np_text + '80',
    },
});
