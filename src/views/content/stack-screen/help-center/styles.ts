import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const HelpCenterStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(10),
    },
    np_header_box: {
        gap: ms(4),
    },
    np_text_header: {
        fontSize: ms(17),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    np_text_sub_header: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
    },
    np_form_container: {
        flexGrow: 1,
        marginTop: ms(15),
    },
    np_atachment_box: {
        gap: ms(16),
    },

    //upload fileds styles
    container: {
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        overflow: 'hidden',
        // elevation: 5,
        // shadowColor: colors.np_text + '99',
        borderWidth: ms(1),
        borderColor: colors.np_text + '1A',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: colors.np_white,
        elevation: 2,
        shadowColor: colors.np_text + '80',
    },
    iconContainer: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '1A',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: ms(12),
    },
    headerTextContainer: {
        flexShrink: 1,
    },
    title: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    subtitle: {
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
    },
    uploadBox: {
        height: ms(90),
        borderWidth: ms(1),
        borderStyle: 'dashed',
        borderColor: colors.np_primary + '1A',
        borderRadius: ms(12),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '08',
    },
    form: {
        padding: ms(16),
    },
    uploadText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
    },
    fileInfo: {
        marginTop: ms(6),
        fontSize: ms(12),
        fontFamily: fonts.Font_400,
        color: colors.np_text + '80',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: ms(14),
        gap: ms(10),
    },
    uploadButton: {
        paddingHorizontal: ms(20),
        height: ms(40),
        borderRadius: ms(100),
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_text + '26',
        justifyContent: 'center',
        alignItems: 'center',
    },
    uploadButtonText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
});
