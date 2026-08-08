import { View, Text, TouchableOpacity } from 'react-native';
import React, { useRef, useState } from 'react';
import { DocumentUploadFormstyles as styles } from './styles';
import { Controller } from 'react-hook-form';
import {
    openCamera,
    openGallery,
} from '../../../../services/media/image.service';
import Formfields from '../../core/formFields.json';
import UploadIcon from '@svgs/upload.svg';
import { colors, IconProps } from '../../../../theme';
import ActionModal from '../../../../components/common/action-modal/ActionModal';
import ImageBox from '../../../../components/common/image-box/ImageBox';
import { formatFileSize } from '../../../../utils/formatFileSize';
import { pickDocument } from '../../../../services/media/document.service';
import { types } from '@react-native-documents/picker';
import AnimatedLottie from '../../../../components/common/animated-lottie/AnimatedLottie';
import VoiceRecordContent, {
    VoiceRecordRef,
} from '../../../../components/modal-content/voice-record-content/VoiceRecordContent';
import { useToast } from '@store/toast/toast.selector';
import { useBiometric } from '@store/biometric/biometric.selector';

interface DocumentUploadProps {
    parent?: string;
    name: string;
    control: any;
    Icon?: any;
    size?: any;
    clearWhenReupload?: (type: string) => void;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({
    parent,
    name,
    control,
    Icon,
    size,
    clearWhenReupload,
}) => {
    const Fields: Record<string, any> = Formfields;
    const FieldName = parent ? Fields[parent][name] : Fields[name];

    const [showModal, setShowModal] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string | null>(null);

    const { showToast } = useToast();
    const { setSkipAppLock } = useBiometric();

    const voiceRecordRef = useRef<VoiceRecordRef>(null);

    const resetUploadState = () => {
        clearWhenReupload?.(name);
    };

    const handleCamera = async (onChange: (value: any) => void) => {
        try {
            setSkipAppLock(true);
            const image = await openCamera();
            if (image) {
                resetUploadState();

                onChange({
                    ...image,
                    uploaded: false,
                });
            }
            setShowModal(false);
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
            if (image) {
                resetUploadState();

                onChange({
                    ...image,
                    uploaded: false,
                });
            }
            setShowModal(false);
        } catch (error) {
            console.log(error);
        } finally {
            setSkipAppLock(false);
        }
    };

    const MAX_VIDEO_SIZE = 30 * 1024 * 1024; // 30 MB

    const handleVideo = async (onChange: (value: any) => void) => {
        try {
            setSkipAppLock(true);
            const file = await pickDocument({
                type: [types.video],
            });

            if (file) {
                if ((file.size ?? 0) > MAX_VIDEO_SIZE) {
                    showToast(
                        'error',
                        'Please select a video smaller than 30 MB.',
                    );
                    resetUploadState();
                    onChange(null); // clear selected value
                    return;
                }
                resetUploadState();
                onChange({
                    ...file,
                    uploaded: false,
                });
            }
        } catch (error) {
            console.log(error);
        } finally {
            setSkipAppLock(false);
        }
    };

    const openModal = (type: string) => {
        setModalType(type);
        setShowModal(true);
    };

    const handleUploadClick = (onChange: (value: any) => void) => {
        if (name === 'video') {
            handleVideo(onChange);
        } else if (name === 'audio') {
            openModal('audio');
        } else openModal('photo');
    };

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                const fileName = value?.filename || value?.name || '';
                const fileSize = formatFileSize(value?.size) || '';

                return (
                    <>
                        <View>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={[
                                    styles.uploadBox,
                                    error && styles.np_error_container,
                                ]}
                                onPress={() => handleUploadClick(onChange)}
                            >
                                {value ? (
                                    <View
                                        style={styles.np_content_view_wrapper}
                                    >
                                        <View style={styles.np_imageContainer}>
                                            {name === 'image' ||
                                            name === 'file' ? (
                                                <ImageBox
                                                    {...{
                                                        source: value?.path,
                                                    }}
                                                />
                                            ) : (
                                                <View
                                                    style={styles.np_other_docs}
                                                >
                                                    <AnimatedLottie
                                                        {...{
                                                            source: require('../../../../assets/animation/play.json'),
                                                        }}
                                                    />
                                                </View>
                                            )}
                                        </View>
                                        <View style={styles.np_info_cintainer}>
                                            <Text style={styles.np_file_name}>
                                                {fileName}
                                            </Text>
                                            <Text style={styles.np_file_size}>
                                                {fileSize}
                                            </Text>
                                        </View>
                                    </View>
                                ) : (
                                    <>
                                        <View style={styles.iconContainer}>
                                            {Icon ? (
                                                <Icon
                                                    {...IconProps(size)}
                                                    fill={colors.np_primary}
                                                />
                                            ) : (
                                                <UploadIcon
                                                    fill={colors.np_primary}
                                                    {...IconProps(25)}
                                                />
                                            )}
                                        </View>
                                        <Text style={styles.uploadText}>
                                            {FieldName?.label}
                                        </Text>
                                        <Text style={styles.fileInfo}>
                                            {FieldName.placeholder}
                                        </Text>
                                    </>
                                )}
                            </TouchableOpacity>
                            {error && (
                                <Text style={styles.np_error}>
                                    {' '}
                                    {error.message}{' '}
                                </Text>
                            )}
                        </View>
                        <ActionModal
                            {...{
                                isModalVisible: showModal,
                                setIsModalVisible: setShowModal,
                                header:
                                    modalType === 'photo'
                                        ? 'Choose Option'
                                        : 'Record voice note',
                                onCloseModal: () => {
                                    voiceRecordRef.current?.stopRecording();
                                    setShowModal(false);
                                },
                                isModalCenter:
                                    modalType === 'photo' ? false : true,
                            }}
                        >
                            {modalType === 'photo' ? (
                                <View style={styles.np_modal_content}>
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
                                </View>
                            ) : (
                                <VoiceRecordContent
                                    ref={voiceRecordRef}
                                    onChange={(audio) => {
                                        // Reset previous upload state when recording again
                                        resetUploadState();

                                        onChange({
                                            ...audio,
                                            uploaded: false,
                                        });

                                        setTimeout(() => {
                                            setShowModal(false);
                                        }, 500);
                                    }}
                                />
                            )}
                        </ActionModal>
                    </>
                );
            }}
        />
    );
};

export default DocumentUpload;
