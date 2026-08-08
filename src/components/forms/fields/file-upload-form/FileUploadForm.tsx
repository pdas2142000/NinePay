/**React Imports */
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    NativeModules,
} from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { FileUploadFormstyles as styles } from './styles';
import Formfields from '../../core/formFields.json';
import { colors, IconProps } from '../../../../theme';

/** Liabary*/
import { Controller } from 'react-hook-form';

/*Icons*/
// import EyeIcon from '@svgs/eye.svg';
import LockIcon from '@svgs/lock.svg';
import UploadIcon from '@svgs/register/cloud.svg';
// import PictureIcon from '@svgs/register/picture.svg';
import EditIcon from '@svgs/register/pencil.svg';
import TrashIcon from '@svgs/register/trash.svg';

/*Components*/
import ActionModal from '../../../common/action-modal/ActionModal';
import PreviewImageBox from '../../../modal-content/preview-image-box/PreviewImageBox';
import {
    openCamera,
    openGallery,
} from '../../../../services/media/image.service';
import { formatFileSize } from '../../../../utils/formatFileSize';
import { useBiometric } from '@store/biometric/biometric.selector';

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

    const handleCamera = async (
        onChange: (value: any) => void,
        shopPhotoFiledName?: string,
    ) => {
        try {
            setSkipAppLock(true);
            const image = await openCamera(shopPhotoFiledName === 'shop_photo');

            // user cancelled
            if (!image) {
                return;
            }
            let finalImage = { ...image };

            // Check if this component instance is processing 'shop_photo'
            if (name === 'shop_photo') {
                try {
                    // Apply native timestamp onto the image path
                    const stampedPath = await ImageTimestamp.addTimestamp(
                        image.path,
                    );

                    // Update the path variables inside the image object
                    finalImage.path = stampedPath;
                } catch (timestampError) {
                    console.log(
                        'Failed to apply timestamp, fallback to raw image:',
                        timestampError,
                    );
                    // Fallback to original image if native module throws an unexpected error
                    finalImage = image;
                }
            }
            // replace previous image
            onChange(finalImage);

            /** reset upload */
            onResetUpload?.();

            setShowPreviewModal(false);
        } catch (error) {
            console.log(error);
        } finally {
            setSkipAppLock(false);
        }
    };

    const handleGallery = async (onChange: (value: any) => void) => {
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
            console.log(error);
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
                            {/* lable */}
                            <View style={styles.np_lable_box}>
                                {label ? (
                                    <>
                                        <Text style={styles.np_lable_text}>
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
                                                handleCamera(onChange, name);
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
                                            styles.np_lable_icon_box,
                                            styles.np_action_btn_wrapper,
                                        ]}
                                    >
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            style={styles.np_preview_box}
                                            onPress={() => {
                                                if (!disabled) {
                                                    onModalOpen('upload');
                                                }
                                            }}
                                        >
                                            <EditIcon
                                                {...IconProps(15)}
                                                fill={
                                                    colors.np_secondary + 'B3'
                                                }
                                            />
                                        </TouchableOpacity>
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
