import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';

export const requestGalleryPermission = async () => {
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
export const requestCameraPermission = async () => {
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

export const formatFileSize = (bytes: number) => {
        if (bytes < 1024) {
            return `${bytes} B`;
        } else if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(2)} KB`;
        } else {
            return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
        }
    };