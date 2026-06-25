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
import messaging from '@react-native-firebase/messaging';
import { notification } from './src/utils/notification';

messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    console.log('A background FCM message arrived!', remoteMessage);
    await notification(
        remoteMessage.notification?.title,
        remoteMessage.notification?.body,
    );
});

AppRegistry.registerComponent(appName, () => App);
