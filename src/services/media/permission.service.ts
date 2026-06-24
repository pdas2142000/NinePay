import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';

/**
 * request camera permission
 * @returns
 */
export const requestCameraPermission = async (): Promise<boolean> => {
    try {
        if (Platform.OS !== 'android') {
            return true;
        }
        const permission = PermissionsAndroid.PERMISSIONS.CAMERA;
        const alreadyGranted = await PermissionsAndroid.check(permission);
        if (alreadyGranted) {
            return true;
        }
        const granted = await PermissionsAndroid.request(permission, {
            title: 'Camera Permission',
            message: 'App needs access to your camera',
            buttonPositive: 'Allow',
            buttonNegative: 'Cancel',
        });
        console.log('Camera Permission =>', granted);
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            return true;
        }
        if (granted === PermissionsAndroid.RESULTS.DENIED) {
            Alert.alert('Permission Denied', 'Camera permission denied');
            return false;
        }
        if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            Alert.alert(
                'Permission Required',
                'Please enable camera permission from settings',
                [
                    {
                        text: 'Open Settings',
                        onPress: () => Linking.openSettings(),
                    },
                    {
                        text: 'Cancel',
                        style: 'cancel',
                    },
                ],
            );
            return false;
        }
        return false;
    } catch (err) {
        console.log('Camera Permission Error =>', err);
        return false;
    }
};

/**
 * request gallery permission
 * @returns
 */
export const requestGalleryPermission = async (): Promise<boolean> => {
    try {
        if (Platform.OS !== 'android') {
            return true;
        }

        let permission: any;

        if (Number(Platform.Version) >= 33) {
            permission = PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES;
        } else {
            permission = PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;
        }

        // Check existing permission first
        const alreadyGranted = await PermissionsAndroid.check(permission);

        if (alreadyGranted) {
            return true;
        }

        const granted = await PermissionsAndroid.request(permission, {
            title: 'Gallery Permission',
            message: 'App needs access to your gallery',
            buttonPositive: 'Allow',
            buttonNegative: 'Cancel',
        });

        console.log('Permission Result =>', granted);

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            return true;
        }

        if (granted === PermissionsAndroid.RESULTS.DENIED) {
            console.log('User denied permission');
            return false;
        }

        if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            console.log('Never ask again selected');

            Alert.alert(
                'Permission Required',
                'Please enable gallery permission from settings',
                [
                    {
                        text: 'Open Settings',
                        onPress: () => Linking.openSettings(),
                    },
                    {
                        text: 'Cancel',
                        style: 'cancel',
                    },
                ],
            );

            return false;
        }

        return false;
    } catch (err) {
        console.log('Permission Error =>', err);
        return false;
    }
};

/**
 * request audio permission
 * @returns
 */
export const requestAudioPermission = async (): Promise<boolean> => {
    if (Platform.OS === 'ios') {
        return true;
    }

    try {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            {
                title: 'Microphone Permission',
                message:
                    'This app needs access to your microphone to record voice notes.',
                buttonNeutral: 'Ask Me Later',
                buttonNegative: 'Cancel',
                buttonPositive: 'OK',
            },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
        console.warn(err);
        return false;
    }
};

/**
 * request notification permission
 * @returns
 */
export const requestNotificationPermission = async (): Promise<boolean> => {
    try {
        if (Platform.OS !== 'android') {
            return true;
        }
        // Android 12 and below don't require runtime notification permission
        if (Number(Platform.Version) < 33) {
            return true;
        }
        const permission = PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS;
        const alreadyGranted = await PermissionsAndroid.check(permission);
        if (alreadyGranted) {
            return true;
        }
        const granted = await PermissionsAndroid.request(permission, {
            title: 'Notification Permission',
            message: 'App needs permission to send you notifications.',
            buttonPositive: 'Allow',
            buttonNegative: 'Cancel',
        });

        console.log('Notification Permission =>', granted);

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            return true;
        }
        if (granted === PermissionsAndroid.RESULTS.DENIED) {
            Alert.alert('Permission Denied', 'Notification permission denied');
            return false;
        }
        if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            Alert.alert(
                'Permission Required',
                'Please enable notification permission from settings',
                [
                    {
                        text: 'Open Settings',
                        onPress: () => Linking.openSettings(),
                    },
                    {
                        text: 'Cancel',
                        style: 'cancel',
                    },
                ],
            );
            return false;
        }
        return false;
    } catch (err) {
        console.log('Notification Permission Error =>', err);
        return false;
    }
};
