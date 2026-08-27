/**React Imports */
import { View, Text, Modal, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';

/** Library */
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Icons */
import CrossIcon from '@svgs/cross.svg';

/**Components */
import AppToast from '@comp/app-toast';

/**Styles */
import { ActionModalStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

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
    const insets = useSafeAreaInsets();

    return (
        <Modal
            visible={isModalVisible}
            transparent
            statusBarTranslucent
            navigationBarTranslucent={false}
            animationType="fade"
            onRequestClose={() => setIsModalVisible(false)}
        >
            <View
                style={[
                    styles.np_modal_overlay,
                    { paddingBottom: insets.bottom },
                    isModalCenter && styles.np_is_modal_center,
                ]}
            >
                <View
                    style={[
                        styles.np_modal_content,
                        isModalCenter && styles.np_is_modal_center_content,
                    ]}
                >
                    {header && (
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
                    )}

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ flexGrow: 1 }}
                        keyboardShouldPersistTaps="handled"
                    >
                        {children}
                    </ScrollView>
                </View>
                <AppToast />
            </View>
        </Modal>
    );
};

export default ActionModal;
