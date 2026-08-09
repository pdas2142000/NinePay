import notifee, {
    AndroidImportance,
    AndroidStyle,
} from '@notifee/react-native';

export const showNotification = async (title?: string, body?: string) => {
    const channelId = await notifee.createChannel({
        id: 'default',
        name: 'NinePay Notifications',
        importance: AndroidImportance.HIGH,
    });
    await notifee.displayNotification({
        title,
        body,
        android: {
            channelId,
            smallIcon: 'ic_notification',
            style: {
                type: AndroidStyle.BIGTEXT,
                text: body || '',
            },
            showTimestamp: true,
            pressAction: {
                id: 'default',
            },
        },
    });
};
