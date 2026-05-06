import { View, Text, Modal } from 'react-native';
import React from 'react';
import { ActionModalStyles as styles } from './styles';

interface ActionModalProps {
    isModalVisible: boolean;
    setIsModalVisible: (visible: boolean) => void;
    header?: string | undefined;
    children: React.ReactNode;
    onCloseModal?: () => void;
}

const ActionModal: React.FC<ActionModalProps> = ({
    isModalVisible,
    setIsModalVisible,
    header,
    children,
    onCloseModal,
}) => {
    return (
        <Modal
            visible={isModalVisible}
            transparent
            animationType="fade"
            onRequestClose={() => setIsModalVisible(false)}
        >
            <View style={styles.np_modal_overlay}>
                <View style={styles.np_modal_content}>
                    <View style={styles.np_modal_header}>
                        <Text style={styles.np_modal_header_text}>
                            {header}
                        </Text>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default ActionModal;
