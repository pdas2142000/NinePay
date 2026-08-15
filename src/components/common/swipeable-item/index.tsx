/**React Imports */
import {
    View,
    Text,
    StyleProp,
    ViewStyle,
    TouchableOpacity,
} from 'react-native';
import React, { useRef } from 'react';

/**Library */
import Swipeable, {
    SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated from 'react-native-reanimated';

/**Styles */
import { SwipeableItemStyles as styles } from './styles';

interface SwipeableItemProps {
    children: React.ReactNode;
    onDelete?: () => void;
    rightActionWidth?: number;
    containerStyle?: StyleProp<ViewStyle>;
    actionContainerStyle?: StyleProp<ViewStyle>;
    deleteText?: string;
    deleteIcon?: React.ReactNode;
    disabled?: boolean;
}

// Shared reference for all SwipeableItems
let openedSwipeable: SwipeableMethods | null = null;

const SwipeableItem: React.FC<SwipeableItemProps> = ({
    children,
    onDelete,
    rightActionWidth = 75,
    containerStyle,
    actionContainerStyle,
    deleteText = 'Delete',
    deleteIcon,
    disabled = false,
}) => {
    const swipeableRef = useRef<SwipeableMethods>(null);

    const handleSwipeableOpen = () => {
        if (openedSwipeable && openedSwipeable !== swipeableRef.current) {
            openedSwipeable.close();
        }

        openedSwipeable = swipeableRef.current;
    };

    const handleSwipeableClose = () => {
        if (openedSwipeable === swipeableRef.current) {
            openedSwipeable = null;
        }
    };

    const renderRightActions = () => (
        <Animated.View
            style={[
                styles.actionContainer,
                { width: rightActionWidth },
                actionContainerStyle,
            ]}
        >
            <TouchableOpacity
                activeOpacity={0.8}
                style={styles.deleteButton}
                onPress={onDelete}
            >
                {deleteIcon}
                <Text style={styles.deleteText}>{deleteText}</Text>
            </TouchableOpacity>
        </Animated.View>
    );

    if (disabled) {
        return <View style={containerStyle}>{children}</View>;
    }

    return (
        <Swipeable
            ref={swipeableRef}
            overshootRight={false}
            renderRightActions={renderRightActions}
            onSwipeableOpen={handleSwipeableOpen}
            onSwipeableClose={handleSwipeableClose}
        >
            <View style={containerStyle}>{children}</View>
        </Swipeable>
    );
};

export default SwipeableItem;
