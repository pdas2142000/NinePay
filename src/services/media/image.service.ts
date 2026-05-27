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
        width: 400,
        height: 400,
        cropping: true,
        compressImageQuality: 0.6,
        mediaType: 'photo',
        useFrontCamera: isBackCamera ? false : true,
        forceJpg: true,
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
        width: 400,
        height: 400,
        cropping: true,
        compressImageQuality: 0.6,
        mediaType: 'photo',
    });
};
