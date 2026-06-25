import notifee, {
    AndroidImportance,
    AndroidStyle,
} from '@notifee/react-native';
import { colors } from '../theme';

export const notification = async (title?: string, body?: string) => {
    const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
    });
    await notifee.displayNotification({
        title,
        body,
        android: {
            channelId,
            smallIcon: 'ic_notification',
            color: colors.np_primary,
            style: {
                type: AndroidStyle.BIGTEXT,
                text: body || '',
            },
            showTimestamp: true,
            pressAction: {
                id: 'default',
            },
            autoCancel: true,
            groupId: 'ninepay_notifications',
        },
    });
};
