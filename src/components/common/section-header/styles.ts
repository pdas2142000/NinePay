/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const SectionHeaderStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(10),
    },
    headingGroup: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
    },
    accent: {
        width: ms(4),
        height: ms(28),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary,
    },
    np_image_box: {
        width: ms(30),
        height: ms(30),
        overflow: 'hidden',
    },
    leadingImage: {
        width: '100%',
        height: '100%',
    },
    copy: {
        flex: 1,
        minWidth: 0,
    },
    title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
    subtitle: {
        marginTop: ms(1),
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
    },
    action: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(3),
        paddingLeft: ms(9),
        paddingRight: ms(6),
        paddingVertical: ms(5),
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
});
