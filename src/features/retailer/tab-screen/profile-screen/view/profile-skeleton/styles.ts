/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const ProfileSkeletonStyles = StyleSheet.create({
    container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(24),
        backgroundColor: colors.np_white,
    },
    profileCard: {
        position: 'relative',
        height: ms(188),
        marginTop: ms(16),
        borderRadius: ms(20),
        overflow: 'hidden',
        paddingHorizontal: ms(18),
        paddingTop: ms(20),
        paddingBottom: ms(14),
        backgroundColor: colors.np_primary + '12',
    },
    decorCircleOne: {
        position: 'absolute',
        width: ms(210),
        height: ms(210),
        borderRadius: ms(105),
        top: ms(-116),
        right: ms(-62),
        backgroundColor: colors.np_white + '52',
    },
    decorCircleTwo: {
        position: 'absolute',
        width: ms(136),
        height: ms(136),
        borderRadius: ms(68),
        left: ms(-70),
        bottom: ms(-78),
        backgroundColor: colors.np_primary + '08',
    },
    decorOrbit: {
        position: 'absolute',
        top: ms(-22),
        right: ms(-18),
        width: ms(112),
        height: ms(112),
        borderRadius: ms(56),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    decorOrbitInner: {
        width: ms(78),
        height: ms(78),
        borderRadius: ms(39),
        borderWidth: 1,
        borderColor: colors.np_primary + '0A',
    },
    profileTop: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(14),
    },
    profileInfo: {
        flex: 1,
        gap: ms(7),
    },
    avatarFrame: {
        padding: ms(3),
        borderRadius: ms(100),
        borderWidth: 1,
        borderColor: colors.np_white + '80',
        backgroundColor: colors.np_white + '40',
    },
    profileBottom: {
        minHeight: ms(52),
        justifyContent: 'flex-end',
    },
    profileMeta: {
        gap: ms(5),
        alignItems: 'flex-start',
    },
    menuContainer: {
        marginTop: ms(24),
        gap: ms(18),
    },
    section: {
        width: '100%',
    },
    sectionHeading: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        marginBottom: ms(10),
    },
    sectionCard: {
        overflow: 'hidden',
        borderRadius: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        backgroundColor: colors.np_white,
    },
    menuItem: {
        minHeight: ms(58),
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    menuCopy: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    divider: {
        height: 1,
        backgroundColor: colors.np_primary + '0D',
    },
    logoutButton: {
        marginTop: ms(18),
    },
});
