import notifee, { AndroidImportance } from '@notifee/react-native';

export const notification = async (title?: string, body?: string) => {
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
            color: '#111a7a',
            showTimestamp: true,
            pressAction: {
                id: 'default',
            },
        },
    });
};

// smallIcon: 'ic_notification',
//             color: colors.np_primary,
//             style: {
//                 type: AndroidStyle.BIGTEXT,
//                 text: body || '',
//             },
//             autoCancel: true,
//             groupId: 'ninepay_notifications',
