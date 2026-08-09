import { StyleSheet } from 'react-native';

export const ProfileSkeletonStyles = StyleSheet.create({
    container: {
        padding: 12,
        backgroundColor: '#FFFFFF',
        flexGrow: 1,
    },

    profileCard: {
        borderRadius: 18,
        overflow: 'hidden',
        padding: 18,
        marginBottom: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F1F1F1',
    },

    profileTop: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    profileInfo: {
        marginLeft: 14,
        flex: 1,
    },

    profileBottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 20,
    },

    sectionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#F1F1F1',
        marginBottom: 10,
        overflow: 'hidden',
    },

    sectionTitle: {
        marginHorizontal: 14,
        marginTop: 14,
        marginBottom: 5,
    },

    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 18,
    },

    divider: {
        height: 1,
        backgroundColor: '#F2F2F2',
    },

    logoutContainer: {
        marginTop: 'auto',
        paddingTop: 40,
        paddingBottom: 20,
    },

    mt8: {
        marginTop: 8,
    },
});
