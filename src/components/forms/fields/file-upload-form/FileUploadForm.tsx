/**React Imports */
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { FileUploadFormstyles as styles } from './styles';
import Formfields from '../../core/formFields.json';
import { colors, IconProps } from '../../../../theme';
import {
    formatFileSize,
    requestCameraPermission,
    requestGalleryPermission,
} from './helper';

/** Liabary*/
import { Controller } from 'react-hook-form';
import ImagePicker from 'react-native-image-crop-picker';

/*Icons*/
import EyeIcon from '@svgs/eye.svg';
import LockIcon from '@svgs/lock.svg';
import UploadIcon from '@svgs/register/cloud.svg';
import PictureIcon from '@svgs/register/picture.svg';
import EditIcon from '@svgs/register/pencil.svg';
import TrashIcon from '@svgs/register/trash.svg';

/*Components*/
import ActionModal from '../../../action-modal/ActionModal';
import PreviewImageBox from '../../../modal-content/preview-image-box/PreviewImageBox';

/*Types*/
interface FileUploadFormProps {
    name: string;
    parent?: string;
    control: any;
    label?: boolean;
    children?: React.ReactNode;
    previewImage?: any;
    imageMode?: any;
    isUploaded?: boolean;
    onResetStatus?: () => void;
    previousUploaded?: boolean;
    uploadedDocument?: any;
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
    onResetStatus,
    previousUploaded,
    isUploaded,
    uploadedDocument,
}) => {
    const [ShowPreviewModal, setShowPreviewModal] = useState<boolean>(false);
    const [ModalType, setModalType] = useState<string>('');

    const Fields: Record<string, any> = Formfields;
    const FieldName = parent ? Fields[parent][name] : Fields[name];

    const isDisabled = !previousUploaded && !isUploaded;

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

    const openCamera = async (onChange: (value: any) => void) => {
        try {
            const permission = await requestCameraPermission();

            if (!permission) {
                return;
            }

            const clickedImage = await ImagePicker.openCamera({
                width: 400,
                height: 400,
                cropping: true,
                compressImageQuality: 0.6,
                mediaType: 'photo',
            });

            onChange(clickedImage);
            setShowPreviewModal(false);
        } catch (error) {
            console.log('Camera error:', error);
        }
    };

    const openGallery = async (onChange: (value: any) => void) => {
        try {
            const permission = await requestGalleryPermission();

            if (!permission) {
                console.log('Permission denied');
                return;
            }

            const img = await ImagePicker.openPicker({
                width: 400,
                height: 400,
                mediaType: 'photo',
                cropping: Number(Platform.Version) >= 29,
                compressImageQuality: 0.6,
            });

            onChange(img);
            setShowPreviewModal(false);
        } catch (e) {
            console.log('Gallery Error =>', e);
        }
    };

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                const displayFileName =
                    value?.filename || uploadedDocument?.filename;

                const displayFileSize = value?.size || uploadedDocument?.size;

                const displayMimeType =
                    value?.mime || uploadedDocument?.mimeType;

                const hasFile = value || uploadedDocument;
                return (
                    <>
                        <View style={styles.np_container}>
                            {/* lable */}
                            <View style={styles.np_lable_box}>
                                {label ? (
                                    <Text style={styles.np_lable_text}>
                                        {FieldName?.label}
                                    </Text>
                                ) : null}
                                <View style={styles.np_lable_icon_box}>
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        style={styles.np_preview_box}
                                        onPress={() => onModalOpen('preview')}
                                    >
                                        <EyeIcon
                                            {...IconProps(18)}
                                            fill={colors.np_secondary + 'B3'}
                                        />
                                    </TouchableOpacity>
                                </View>
                            </View>
                            {/* input box */}
                            <View
                                style={[
                                    styles.np_input_box,
                                    {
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
                                        onPress={() => onModalOpen('upload')}
                                    >
                                        {hasFile ? (
                                            <PictureIcon
                                                {...IconProps(25)}
                                                fill={colors.np_primary}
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
                                            onPress={() =>
                                                onModalOpen('upload')
                                            }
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
                                                {displayFileName ||
                                                    'Click to upload'}
                                            </Text>
                                        </TouchableOpacity>
                                        <View>
                                            {hasFile ? (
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
                                                            displayMimeType?.split(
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
                                                            displayFileSize,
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
                                {hasFile && (
                                    <View
                                        style={[
                                            styles.np_lable_icon_box,
                                            styles.np_action_btn_wrapper,
                                        ]}
                                    >
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            style={styles.np_preview_box}
                                            onPress={() =>
                                                onModalOpen('upload')
                                            }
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
                                                    onResetStatus?.();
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
                            {isDisabled && (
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
                                                onResetStatus?.();
                                                openGallery(onChange);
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
                                                onResetStatus?.();
                                                openCamera(onChange);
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
