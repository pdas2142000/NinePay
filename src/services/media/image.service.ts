import ImagePicker from 'react-native-image-crop-picker';
import {
    requestCameraPermission,
    requestGalleryPermission,
} from './permission.service';

/**
 * open camera and ask for permission and return image
 * @returns
 */
export const openCamera = async (isBackCamera?: boolean) => {
    const hasPermission = await requestCameraPermission();

    if (!hasPermission) {
        throw new Error('Camera permission denied');
    }

    return await ImagePicker.openCamera({
        mediaType: 'photo',
        compressImageQuality: 0.6,
        useFrontCamera: !isBackCamera,
        forceJpg: true,

        cropping: true,

        // Allow user actions
        freeStyleCropEnabled: true,
        enableRotationGesture: true,

        // Keep original aspect ratio initially
        width: undefined,
        height: undefined,
    });
};

/**
 * open gallery and ask for permission and return image
 * @returns
 */
export const openGallery = async () => {
    const hasPermission = await requestGalleryPermission();

    if (!hasPermission) {
        throw new Error('Gallery permission denied');
    }

    return await ImagePicker.openPicker({
        mediaType: 'photo',
        compressImageQuality: 0.6,

        cropping: true,
        freeStyleCropEnabled: true,
        enableRotationGesture: true,

        width: undefined,
        height: undefined,
    });
};
