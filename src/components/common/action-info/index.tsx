/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Components */
import AnimateView from '@comp/animate-view';
import Spinner from '@comp/spinner';

/**Styles */
import { ActionInfoStyles as styles } from './styles';

interface ActionInfoProps {
    setIsCloseModal: React.Dispatch<React.SetStateAction<boolean>>;
    onClick: () => void;
    btnText?: string;
    title?: string;
    description: string;
    isLoading?: boolean;
    type?: string;
}

const ActionInfo: React.FC<ActionInfoProps> = ({
    setIsCloseModal,
    onClick,
    btnText,
    title,
    description,
    isLoading,
    type,
}) => {
    return (
        <AnimateView
            delay={0}
            duration={350}
            translateY={40}
            initialScale={0.92}
            scale={1}
        >
            <View style={styles.modalContent}>
                {title && (
                    <AnimateView delay={100} duration={350} translateY={15}>
                        <Text style={styles.modalTitle}>
                            {/* Are you sure you want to logout? */}
                            {title}
                        </Text>
                    </AnimateView>
                )}

                <AnimateView delay={200} duration={400} translateY={15}>
                    <Text style={styles.modalDescription}>
                        {/* You will be signed out of your account and can sign in
                        again anytime to continue using the app. */}
                        {description}
                    </Text>
                </AnimateView>
                <AnimateView delay={300} duration={450} translateY={20}>
                    <View style={styles.modalButtonContainer}>
                        <AnimateView
                            delay={350}
                            duration={350}
                            translateX={-15}
                            style={{ flex: 1 }}
                        >
                            <TouchableOpacity
                                style={styles.cancelButton}
                                disabled={isLoading}
                                onPress={() => setIsCloseModal(false)}
                            >
                                <Text style={styles.cancelButtonText}>
                                    Cancel
                                </Text>
                            </TouchableOpacity>
                        </AnimateView>
                        <AnimateView
                            delay={420}
                            duration={350}
                            translateX={15}
                            style={{ flex: 1 }}
                        >
                            <TouchableOpacity
                                style={[
                                    styles.actionButton,
                                    type === 'logout' && styles.np_logout_btn,
                                ]}
                                disabled={isLoading}
                                onPress={onClick}
                            >
                                {isLoading ? (
                                    <Spinner
                                        {...{
                                            size: 20,
                                        }}
                                    />
                                ) : (
                                    <Text
                                        style={[
                                            styles.actionButtonText,
                                            type === 'logout' &&
                                                styles.np_logout_btn_text,
                                        ]}
                                    >
                                        {btnText || 'Logout'}
                                    </Text>
                                )}
                            </TouchableOpacity>
                        </AnimateView>
                    </View>
                </AnimateView>
            </View>
        </AnimateView>
    );
};

export default ActionInfo;
