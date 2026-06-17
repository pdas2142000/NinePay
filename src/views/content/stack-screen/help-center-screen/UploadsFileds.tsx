/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';
import { UploadsFiledsProps } from '../../../../models/content-models/help-center/helpCenter.model';

/**Icons */
import EyeIcon from '@svgs/eye.svg';

/**Components */
import ActionModal from '@comp/action-modal/ActionModal';
import PlayerContent from '../../../../components/modal-content/player-content/PlayerContent';
import VideoPlayerContent from '../../../../components/modal-content/video-player-content/VideoPlayerContent';
import ImageContent from '../../../../components/modal-content/image-content/ImageContent';
import Spinner from '@comp/spinner/Spinner';

/**Main Export */
const UploadsFileds: React.FC<UploadsFiledsProps> = ({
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
    isBtnLoading,
    hideClearButton,
    isUploaded,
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
                                    isBtnLoading && styles.disabledButton,
                                    isUploaded && styles.np_success,
                                    (isBtnLoading || isUploaded) && {
                                        opacity: 0.6,
                                    },
                                ]}
                                onPress={onPress}
                                activeOpacity={0.8}
                                disabled={isBtnLoading || isUploaded}
                            >
                                {isBtnLoading ? (
                                    <Spinner
                                        {...{
                                            backgroundColor: colors.np_white,
                                            color: colors.np_primary,
                                        }}
                                    />
                                ) : (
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
                                )}
                            </TouchableOpacity>
                        </View>
                    )}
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
                        <PlayerContent
                            {...{
                                url: fieldValue?.fieldValue?.fileUri ?? '',
                            }}
                        />
                    ) : fieldValue?.fieldName === 'video' ? (
                        <VideoPlayerContent
                            {...{
                                url: fieldValue?.fieldValue?.uri ?? '',
                            }}
                        />
                    ) : (
                        <ImageContent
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

export default UploadsFileds;
