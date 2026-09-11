/**React Imports */
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    NativeModules,
} from 'react-native';
import React, { useState } from 'react';

/**Library */
import { Controller } from 'react-hook-form';

/**Local Import */
import Formfields from '@core/forms/formFields.json';

/**Styles */
import { FileUploadFormstyles as styles } from './styles';
import { colors, IconProps } from '@theme';

/*Icons*/
// import EyeIcon from '@svgs/eye.svg';
import LockIcon from '@svgs/lock.svg';
import UploadIcon from '@svgs/upload.svg';
// import PictureIcon from '@svgs/help-center/photo.svg';
import EditIcon from '@svgs/register/pencil.svg';
import TrashIcon from '@svgs/register/trash.svg';

/*Components*/
import ActionModal from '@comp/action-modal';
import { PreviewImageBox } from '@mediaPreview';
import { openCamera, openGallery } from '@core/media/image.service';
import { formatFileSize } from '@utils';
import { useBiometric } from '@store/biometric/biometric.selector';
import type { LocationData } from '@core/media/location.service';
import {
    getCurrentLocation,
    requestLocationPermission,
} from '@core/media/location.service';
import { useToast } from '@store/toast/toast.selector';
import ReactNativeBlobUtil from 'react-native-blob-util';

const { ImageTimestamp } = NativeModules;

/*Types*/
interface FileUploadFormProps {
    name: string;
    parent?: string;
    control: any;
    label?: boolean;
    children?: React.ReactNode;
    previewImage?: any;
    imageMode?: any;
    disabled?: boolean;
    isOptional?: boolean;
    isUploaded?: boolean;
    onResetUpload?: () => void;
}

/** Main export*/
export const FileUploadForm: React.FC<FileUploadFormProps> = ({
    name,
    parent,
    control,
    label,
    children,
    previewImage,
    imageMode,
    disabled,
    isOptional,
    isUploaded,
    onResetUpload,
}) => {
    const [ShowPreviewModal, setShowPreviewModal] = useState<boolean>(false);
    const [ModalType, setModalType] = useState<string>('');

    const { setSkipAppLock } = useBiometric();
    const { showToast } = useToast();
    const captureInProgress = React.useRef(false);

    const prepareImage = async (
        image: Awaited<ReturnType<typeof openCamera>>,
        location?: LocationData | null,
    ) => {
        if (name !== 'shop_photo') return image;
        if (!location) {
            throw new Error(
                'Unable to get your location. Enable location services and try again.',
            );
        }
        const path: string = await ImageTimestamp.addTimestampWithLocation(
            image.path,
            location.latitude,
            location.longitude,
        );
        const file = await ReactNativeBlobUtil.fs.stat(
            path.replace(/^file:\/\//, ''),
        );
        return {
            ...image,
            path,
            mime: 'image/jpeg',
            filename: path.split('/').pop(),
            size: Number(file.size),
        };
    };

    const Fields: Record<string, any> = Formfields;
    const FieldName = parent ? Fields[parent][name] : Fields[name];

    const onModalOpen = (type: string) => {
        setModalType(type);
        setShowPreviewModal(true);
    };

    const onModalClose = () => {
        setShowPreviewModal(false);
        setModalType('');
    };
    const modalHeader =
        ModalType === 'preview'
            ? 'Preview Sample'
            : ModalType === 'upload'
            ? 'Choose Upload Option '
            : 'Edit Document';

    const handleCamera = async (onChange: (value: any) => void) => {
        if (captureInProgress.current) return;
        captureInProgress.current = true;
        try {
            setSkipAppLock(true);
            let location: LocationData | null = null;
            if (name === 'shop_photo') {
                if (!(await requestLocationPermission())) {
                    throw new Error(
                        'Allow location access to capture your shop photo.',
                    );
                }
                try {
                    location = await getCurrentLocation();
                } catch {
                    throw new Error(
                        'Unable to get your location. Enable location services and try again.',
                    );
                }
                if (
                    !location ||
                    !Number.isFinite(location.latitude) ||
                    !Number.isFinite(location.longitude)
                ) {
                    throw new Error(
                        'Unable to get your location. Please try again.',
                    );
                }
            }
            const image = await openCamera();

            // user cancelled
            if (!image) {
                return;
            }
            const finalImage = await prepareImage(image, location);

            // replace previous image
            onChange(finalImage);

            /** reset upload */
            onResetUpload?.();

            setShowPreviewModal(false);
        } catch (error) {
            console.log('object', error);
            const captureError = error as { code?: string; message?: string };
            if (captureError?.code !== 'E_PICKER_CANCELLED') {
                showToast(
                    'error',
                    captureError?.message ||
                        'Unable to prepare the photo. Please try again.',
                );
            }
        } finally {
            captureInProgress.current = false;
            setSkipAppLock(false);
        }
    };

    const handleGallery = async (onChange: (value: any) => void) => {
        if (name === 'shop_photo') {
            await handleCamera(onChange);
            return;
        }
        try {
            setSkipAppLock(true);
            const image = await openGallery();

            // user cancelled
            if (!image) {
                return;
            }

            // replace old image only after success
            onChange(image);

            /** reset upload */
            onResetUpload?.();

            setShowPreviewModal(false);
        } catch (error) {
            console.log('object', error);
        } finally {
            setSkipAppLock(false);
        }
    };

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                return (
                    <>
                        <View style={styles.np_container}>
                            {/* label */}
                            <View style={styles.np_label_box}>
                                {label ? (
                                    <>
                                        <Text style={styles.np_label_text}>
                                            {FieldName?.label}
                                        </Text>
                                        <Text style={styles.np_optional_text}>
                                            {isOptional
                                                ? '(Optional)'
                                                : '(Required)'}
                                        </Text>
                                    </>
                                ) : null}
                            </View>
                            {/* input box */}
                            <View
                                style={[
                                    styles.np_input_box,
                                    {
                                        opacity: disabled ? 0.5 : 1,
                                        borderColor: error
                                            ? colors.np_error
                                            : colors.np_text + '1A',
                                        borderStyle: error ? 'dashed' : 'solid',
                                        backgroundColor: error
                                            ? colors.np_error + '12'
                                            : colors.np_white,
                                    },
                                ]}
                            >
                                <View style={styles.np_image_upload_wrapper}>
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        style={styles.np_image_box}
                                        onPress={() => {
                                            if (disabled) {
                                                return;
                                            }
                                            if (name === 'shop_photo') {
                                                handleCamera(onChange);
                                            } else {
                                                onModalOpen('upload');
                                            }
                                        }}
                                    >
                                        {value ? (
                                            // <PictureIcon
                                            //     {...IconProps(25)}
                                            //     fill={colors.np_primary}
                                            // />
                                            <Image
                                                source={{
                                                    uri:
                                                        value?.path ||
                                                        value?.uri,
                                                }}
                                                style={styles.np_uploaded_image}
                                                resizeMode="cover"
                                            />
                                        ) : (
                                            <UploadIcon
                                                {...IconProps(25)}
                                                fill={colors.np_primary}
                                            />
                                        )}
                                    </TouchableOpacity>
                                    <View style={styles.np_image_info_box}>
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            onPress={() => {
                                                if (disabled) {
                                                    return;
                                                }
                                                if (name === 'shop_photo') {
                                                    handleCamera(onChange);
                                                } else {
                                                    onModalOpen('upload');
                                                }
                                            }}
                                        >
                                            <Text
                                                style={[
                                                    styles.np_image_info_text,
                                                    value &&
                                                        styles.np_active_text,
                                                ]}
                                                numberOfLines={1}
                                                ellipsizeMode="middle"
                                            >
                                                {value?.filename ||
                                                    'Click to upload'}
                                            </Text>
                                        </TouchableOpacity>
                                        <View>
                                            {value ? (
                                                <View
                                                    style={styles.np_image_info}
                                                >
                                                    <Text
                                                        style={[
                                                            styles.np_image_info_subtext,
                                                            {
                                                                textTransform:
                                                                    'uppercase',
                                                            },
                                                        ]}
                                                    >
                                                        {
                                                            value?.mime?.split(
                                                                '/',
                                                            )[1]
                                                        }
                                                    </Text>
                                                    <View
                                                        style={styles.np_dot}
                                                    />
                                                    <Text
                                                        style={[
                                                            styles.np_image_info_subtext,
                                                            {
                                                                textTransform:
                                                                    'uppercase',
                                                            },
                                                        ]}
                                                    >
                                                        {formatFileSize(
                                                            value?.size,
                                                        )}
                                                    </Text>
                                                </View>
                                            ) : (
                                                <Text
                                                    style={
                                                        styles.np_image_info_subtext
                                                    }
                                                >
                                                    Allowed [jpg,jpeg,png] less
                                                    than 10MB
                                                </Text>
                                            )}
                                        </View>
                                    </View>
                                </View>
                                {value && (
                                    <View
                                        style={[
                                            styles.np_label_icon_box,
                                            styles.np_action_btn_wrapper,
                                        ]}
                                    >
                                        {
                                            <TouchableOpacity
                                                activeOpacity={0.8}
                                                style={styles.np_preview_box}
                                                onPress={() => {
                                                    if (!disabled) {
                                                        if (
                                                            name ===
                                                            'shop_photo'
                                                        ) {
                                                            handleCamera(
                                                                onChange,
                                                            );
                                                        } else {
                                                            onModalOpen(
                                                                'upload',
                                                            );
                                                        }
                                                    }
                                                }}
                                            >
                                                <EditIcon
                                                    {...IconProps(15)}
                                                    fill={
                                                        colors.np_secondary +
                                                        'B3'
                                                    }
                                                />
                                            </TouchableOpacity>
                                        }
                                        {!isUploaded && (
                                            <TouchableOpacity
                                                activeOpacity={0.8}
                                                style={[
                                                    styles.np_preview_box,
                                                    {
                                                        backgroundColor:
                                                            colors.np_error +
                                                            '12',
                                                        borderColor:
                                                            colors.np_error +
                                                            '12',
                                                    },
                                                ]}
                                                onPress={() => {
                                                    onChange(null);
                                                }}
                                            >
                                                <TrashIcon
                                                    {...IconProps(15)}
                                                    fill={colors.np_error}
                                                />
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                )}
                            </View>
                            {error && (
                                <Text style={styles.np_error}>
                                    {' '}
                                    {error.message}{' '}
                                </Text>
                            )}
                            {children}
                            {disabled && !isOptional && (
                                <View style={styles.np_desable_box}>
                                    <View style={styles.np_lock_box}>
                                        <LockIcon
                                            {...IconProps(22)}
                                            fill={colors.np_primary}
                                        />
                                    </View>
                                    <View style={styles.np_desable_text_box}>
                                        <Text style={styles.np_desable_text}>
                                            Please complete the upload{'\n'}
                                            fields above.
                                        </Text>
                                    </View>
                                </View>
                            )}
                        </View>

                        {/* modal */}
                        <ActionModal
                            {...{
                                isModalVisible: ShowPreviewModal,
                                setIsModalVisible: setShowPreviewModal,
                                header: modalHeader,
                                onCloseModal: onModalClose,
                                isModalCenter:
                                    ModalType === 'preview' ? true : false,
                            }}
                        >
                            <View style={styles.np_modal_content}>
                                {ModalType === 'preview' ? (
                                    <PreviewImageBox
                                        {...{
                                            image: previewImage,
                                            mode: imageMode,
                                        }}
                                    />
                                ) : (
                                    <View style={styles.np_button_box}>
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            style={styles.np_button}
                                            onPress={() => {
                                                handleGallery(onChange);
                                            }}
                                        >
                                            <Text style={styles.np_button_text}>
                                                Choose From Gallery
                                            </Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            style={styles.np_button}
                                            onPress={() => {
                                                handleCamera(onChange);
                                            }}
                                        >
                                            <Text style={styles.np_button_text}>
                                                Take Photo
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </View>
                        </ActionModal>
                    </>
                );
            }}
        />
    );
};
