/**React Imports */
import {
    View,
    Text,
    Modal,
    ScrollView,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import React from 'react';

/*Local Import*/
import { ActionModalStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';

/*Icons*/
import CrossIcon from '@svgs/cross.svg';

/*Types*/
interface ActionModalProps {
    isModalVisible: boolean;
    setIsModalVisible: (visible: boolean) => void;
    header?: string | null | undefined;
    children: React.ReactNode;
    onCloseModal?: () => void;
    isModalCenter?: boolean;
    isShowCloseButton?: boolean;
}

/*Main export*/
const ActionModal: React.FC<ActionModalProps> = ({
    isModalVisible,
    setIsModalVisible,
    header,
    children,
    onCloseModal,
    isModalCenter = false,
    isShowCloseButton = true,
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
                        <Text
                            style={styles.np_modal_header_text}
                            numberOfLines={1}
                            ellipsizeMode="middle"
                        >
                            {header} {''}
                        </Text>
                        {isShowCloseButton && (
                            <TouchableOpacity
                                onPress={onCloseModal}
                                style={styles.np_modal_header_close}
                            >
                                <CrossIcon
                                    {...IconProps(17)}
                                    fill={colors.np_text + '80'}
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    >
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ flexGrow: 1 }}
                            keyboardShouldPersistTaps="handled"
                        >
                            {children}
                        </ScrollView>
                    </KeyboardAvoidingView>
                </View>
            </View>
        </Modal>
    );
};

export default ActionModal;
