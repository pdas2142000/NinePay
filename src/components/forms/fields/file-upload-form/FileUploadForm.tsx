/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { FileUploadFormstyles as styles } from './styles';
import Formfields from '../../core/formFields.json';
import { colors, IconProps } from '../../../../theme';

/** Liabary*/
import { Controller } from 'react-hook-form';

/*Icons*/
import EyeIcon from '@svgs/eye.svg';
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
}) => {
    const [ShowPreviewModal, setShowPreviewModal] = useState<boolean>(false);
    const [ModalType, setModalType] = useState<string>('');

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

    return (
        <Controller
            name={name}
            control={control}
            render={({
                field: { onChange, onBlur, value },
                fieldState: { error },
            }) => {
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
                                        <UploadIcon
                                            {...IconProps(22)}
                                            fill={colors.np_primary}
                                        />
                                    </TouchableOpacity>
                                    <View style={styles.np_image_info_box}>
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            onPress={() =>
                                                onModalOpen('upload')
                                            }
                                        >
                                            <Text
                                                style={
                                                    styles.np_image_info_text
                                                }
                                                numberOfLines={1}
                                                ellipsizeMode="tail"
                                            >
                                                Click to upload
                                            </Text>
                                        </TouchableOpacity>
                                        <Text
                                            style={styles.np_image_info_subtext}
                                        >
                                            Allowed [jpg,jpeg,png] less than
                                            10MB
                                        </Text>
                                    </View>
                                </View>
                                <View
                                    style={[
                                        styles.np_lable_icon_box,
                                        styles.np_action_btn_wrapper,
                                    ]}
                                >
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        style={styles.np_preview_box}
                                    >
                                        <EditIcon
                                            {...IconProps(15)}
                                            fill={colors.np_secondary + 'B3'}
                                        />
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        style={[
                                            styles.np_preview_box,
                                            {
                                                backgroundColor:
                                                    colors.np_error + '12',
                                                borderColor:
                                                    colors.np_error + '12',
                                            },
                                        ]}
                                    >
                                        <TrashIcon
                                            {...IconProps(15)}
                                            fill={colors.np_error}
                                        />
                                    </TouchableOpacity>
                                </View>
                            </View>
                            {error && (
                                <Text style={styles.np_error}>
                                    {' '}
                                    {error.message}{' '}
                                </Text>
                            )}
                            {children}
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
                                    <Text>helo</Text>
                                )}
                            </View>
                        </ActionModal>
                    </>
                );
            }}
        />
    );
};
