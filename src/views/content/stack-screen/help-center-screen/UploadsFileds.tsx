import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { HelpCenterStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';
import EyeIcon from '@svgs/eye.svg';
import ActionModal from '../../../../components/common/action-modal/ActionModal';
import PlayerContent from '../../../../components/modal-content/player-content/PlayerContent';
import VideoPlayerContent from '../../../../components/modal-content/video-player-content/VideoPlayerContent';
import ImageContent from '../../../../components/modal-content/image-content/ImageContent';

interface UploadsFiledsProps {
    headerTitle: string;
    headerSubText: string;
    onPress: () => void;
    buttonText?: string;
    children: React.ReactNode;
    HeaderIcon?: any;
    HeaderIconSize?: number;
    showViewButton?: boolean;
    fieldValue?: any;
}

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
}) => {
    const [showModal, setShowModal] = useState<boolean>(false);

    console.log('object', fieldValue);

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
                    <TouchableOpacity
                        style={styles.uploadButton}
                        onPress={onPress}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.uploadButtonText}>
                            {buttonText || 'Upload Image'}
                        </Text>
                    </TouchableOpacity>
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
