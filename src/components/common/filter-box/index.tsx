/**React Imports */
import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

/**Components */
import ActionModal from '@comp/action-modal';
import IconButton from '@comp/icon-button';

/**Icons */
import ClearFilterIcon from '@svgs/clear-filter.svg';
import FilterIcon from '@svgs/filter.svg';

/**Styles */
import { FilterBoxStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

interface FilterBoxProps {
    visible: boolean;
    setVisible: (value: boolean) => void;
    children: React.ReactNode;
    title?: string;
    hasActiveFilter?: boolean;
    onClearFilter?: () => void;
    style?: StyleProp<ViewStyle>;
}

const FilterBox: React.FC<FilterBoxProps> = ({
    visible,
    setVisible,
    children,
    title = 'Filter',
    hasActiveFilter = false,
    onClearFilter,
    style,
}) => {
    const closeFilter = () => setVisible(false);
    const canClearFilter = hasActiveFilter && Boolean(onClearFilter);
    const handleClearFilter = () => {
        if (canClearFilter) {
            onClearFilter?.();
        }
    };

    return (
        <>
            <ActionModal
                isModalVisible={visible}
                setIsModalVisible={setVisible}
                header={title}
                onCloseModal={closeFilter}
            >
                {children}
            </ActionModal>

            <View style={[styles.np_actions, style]}>
                <IconButton
                    onPressIn={handleClearFilter}
                    btnStyles={[
                        styles.np_clear_button,
                        !canClearFilter && styles.np_hidden_action,
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel="Clear filters"
                    accessible={canClearFilter}
                    importantForAccessibility={
                        canClearFilter ? 'yes' : 'no-hide-descendants'
                    }
                >
                    <ClearFilterIcon
                        {...IconProps(16)}
                        fill={colors.np_error + 'E6'}
                    />
                </IconButton>

                <IconButton
                    onPress={() => setVisible(true)}
                    accessibilityRole="button"
                    accessibilityLabel="Open filters"
                >
                    <FilterIcon {...IconProps(17)} fill={colors.np_primary} />
                </IconButton>
            </View>
        </>
    );
};

export default FilterBox;
