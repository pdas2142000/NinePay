import { View, Text, Modal, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { ActionModalStyles as styles } from './styles';
import CrossIcon from '@svgs/cross.svg';
import { colors, IconProps } from '../../theme';

interface ActionModalProps {
    isModalVisible: boolean;
    setIsModalVisible: (visible: boolean) => void;
    header?: string | undefined;
    children: React.ReactNode;
    onCloseModal?: () => void;
    isModalCenter?: boolean;
}

const ActionModal: React.FC<ActionModalProps> = ({
    isModalVisible,
    setIsModalVisible,
    header,
    children,
    onCloseModal,
    isModalCenter = false,
}) => {
    return (
        <Modal
            visible={isModalVisible}
            transparent
            animationType="fade"
            onRequestClose={() => setIsModalVisible(false)}
        >
            <View
                style={[
                    styles.np_modal_overlay,
                    isModalCenter && styles.np_is_modal_center,
                ]}
            >
                <View
                    style={[
                        styles.np_modal_content,
                        isModalCenter && styles.np_is_modal_center_content,
                    ]}
                >
                    <View style={styles.np_modal_header}>
                        <Text style={styles.np_modal_header_text}>
                            {header}
                        </Text>
                        <TouchableOpacity
                            onPress={onCloseModal}
                            style={styles.np_modal_header_close}
                        >
                            <CrossIcon
                                {...IconProps(17)}
                                fill={colors.np_text + '80'}
                            />
                        </TouchableOpacity>
                    </View>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ flexGrow: 1 }}
                    >
                        <View style={styles.np_modal_body}>{children}</View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

export default ActionModal;
