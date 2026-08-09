/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import { colors, IconProps } from '@theme';
import { UploadFieldsProps } from '../model/helpCenter.model';

/**Icons */
import EyeIcon from '@svgs/eye.svg';

/**Components */
import ActionModal from '@comp/action-modal';
import { AudioPreview, ImagePreview, VideoPreview } from '@mediaPreview';
import UploadProgress from './UploadProgress';

/**Main Export */
const UploadFields: React.FC<UploadFieldsProps> = ({
    headerTitle,
    headerSubText,
    onPress,
    buttonText,
    children,
    HeaderIcon,
    HeaderIconSize = 20,
    showViewButton = false,
    fieldValue,
    onClear,
    showActionButtons,
    hideClearButton,
    isUploaded,
    progress = 0,
}) => {
    const [showModal, setShowModal] = useState<boolean>(false);

    return (
        <>
            <View style={styles.np_attachment_container}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.np_header_left_Container}>
                        <View style={styles.iconContainer}>
                            <HeaderIcon
                                {...IconProps(HeaderIconSize)}
                                fill={colors.np_primary}
                            />
                        </View>
                        <View style={styles.headerTextContainer}>
                            <Text style={styles.title}>{headerTitle}</Text>
                            <Text style={styles.subtitle}>{headerSubText}</Text>
                        </View>
                    </View>
                    {showViewButton && (
                        <TouchableOpacity
                            style={styles.np_view_container}
                            activeOpacity={0.8}
                            onPress={() => setShowModal(true)}
                        >
                            <EyeIcon
                                {...IconProps(20)}
                                fill={colors.np_primary}
                            />
                        </TouchableOpacity>
                    )}
                </View>
                <View style={styles.form}>
                    {/* Upload Area */}
                    {children}
                    {/* Actions */}
                    {showActionButtons && (
                        <View style={styles.np_button_container}>
                            {!hideClearButton && (
                                <TouchableOpacity
                                    style={[
                                        styles.uploadButton,
                                        styles.np_clear,
                                    ]}
                                    onPress={() => {
                                        onClear?.();
                                        setShowModal(false);
                                    }}
                                    activeOpacity={0.8}
                                >
                                    <Text
                                        style={[
                                            styles.uploadButtonText,
                                            { color: colors.np_primary },
                                        ]}
                                    >
                                        Clear
                                    </Text>
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity
                                style={[
                                    styles.uploadButton,
                                    isUploaded && styles.np_success,
                                    isUploaded && {
                                        opacity: 0.6,
                                    },
                                ]}
                                onPress={onPress}
                                activeOpacity={0.8}
                                disabled={isUploaded}
                            >
                                <Text
                                    style={[
                                        styles.uploadButtonText,
                                        {
                                            color: isUploaded
                                                ? colors.np_green
                                                : colors.np_orange,
                                        },
                                    ]}
                                >
                                    {buttonText || 'Upload Image'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}
                    <UploadProgress progress={progress} />
                </View>
            </View>
            <ActionModal
                {...{
                    isModalVisible: showModal,
                    setIsModalVisible: setShowModal,
                    header:
                        fieldValue?.fieldValue?.filename ||
                        fieldValue?.fieldValue?.name ||
                        '--',
                    isModalCenter: true,
                    isShowCloseButton: true,
                    onCloseModal: () => setShowModal(false),
                }}
            >
                <View style={styles.np_modal_content}>
                    {fieldValue?.fieldName === 'audio' ? (
                        <AudioPreview
                            {...{
                                url: fieldValue?.fieldValue?.fileUri ?? '',
                            }}
                        />
                    ) : fieldValue?.fieldName === 'video' ? (
                        <VideoPreview
                            {...{
                                url: fieldValue?.fieldValue?.uri ?? '',
                            }}
                        />
                    ) : (
                        <ImagePreview
                            {...{
                                url: fieldValue?.fieldValue?.path ?? '',
                            }}
                        />
                    )}
                </View>
            </ActionModal>
        </>
    );
};

export default UploadFields;
