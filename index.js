/**
 * @format
 */

import './ReactotronConfig';
import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

/**
 * Push notification configuration
 */
import {
    getMessaging,
    setBackgroundMessageHandler,
} from '@react-native-firebase/messaging';
import { notification } from './src/utils/notification';

setBackgroundMessageHandler(getMessaging(), async (remoteMessage) => {
    console.log('A new FCM message arrived!', remoteMessage);
    await notification(
        remoteMessage.notification?.title,
        remoteMessage.notification?.body,
    );
});

AppRegistry.registerComponent(appName, () => App);
