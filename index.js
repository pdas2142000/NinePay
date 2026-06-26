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
    await notification(remoteMessage.data?.title, remoteMessage.data?.body);
});

AppRegistry.registerComponent(appName, () => App);
