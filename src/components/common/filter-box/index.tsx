/**React Imports */
import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

/**Components */
import ActionModal from '@comp/action-modal';
import IconButton from '@comp/icon-button';
import Pulse from '@comp/pulse';

/**Icons */
import FilterIcon from '@svgs/filter.svg';

/**Styles */
import { FilterBoxStyles as styles } from './styles';
import { colors, IconProps, ms } from '@theme';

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

    return (
        <>
            <ActionModal
                isModalVisible={visible}
                setIsModalVisible={setVisible}
                header={title}
                onCloseModal={closeFilter}
                isShowClearButton={canClearFilter}
                onClearModal={onClearFilter}
            >
                {children}
            </ActionModal>

            <View style={[styles.np_actions, style]}>
                <IconButton
                    onPress={() => setVisible(true)}
                    accessibilityRole="button"
                    accessibilityLabel={
                        hasActiveFilter
                            ? 'Open filters, filter active'
                            : 'Open filters'
                    }
                >
                    <FilterIcon {...IconProps(17)} fill={colors.np_primary} />
                </IconButton>
                {hasActiveFilter && (
                    <Pulse
                        size={ms(6)}
                        color={colors.np_green}
                        style={styles.np_active_filter}
                    />
                )}
            </View>
        </>
    );
};

export default FilterBox;
