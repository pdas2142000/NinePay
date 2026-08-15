/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Icons */
import CheckCircleIcon from '@svgs/check-circle.svg';

/**Styles */
import { DropdownContentStyles as styles } from './DropdownContent.styles';
import { colors, IconProps, ms } from '@theme';

interface DropdownItem {
    id: string;
    value: string;
}

interface DropdownContentProps {
    onChange: (id: string) => void;
    setShowRoleModal: React.Dispatch<React.SetStateAction<boolean>>;
    selectItem?: DropdownItem;
    options?: DropdownItem[];
}
const DropdownContent: React.FC<DropdownContentProps> = ({
    onChange,
    setShowRoleModal,
    selectItem,
    options,
}) => {
    const onSelectItem = (item: DropdownItem) => {
        onChange(item.id);
        setTimeout(() => setShowRoleModal(false), 200);
    };

    return (
        <View style={styles.np_dropdown_content}>
            {options?.map((item, index) => {
                const isActive = selectItem?.id === item?.id;
                const idDistributorDesable = item?.id === 'DISTRIBUTOR'; // Temporary solution

                return (
                    <TouchableOpacity
                        key={item?.id || index}
                        style={[
                            styles.np_dropdown_item,
                            {
                                backgroundColor: isActive
                                    ? colors.np_orange + '0D'
                                    : colors.np_white,
                                opacity: idDistributorDesable ? 0.5 : 1,
                            },
                        ]}
                        onPress={() => onSelectItem(item)}
                        disabled={idDistributorDesable}
                    >
                        <Text
                            style={[
                                styles.np_text,
                                {
                                    color: isActive
                                        ? colors.np_orange
                                        : colors.np_black,
                                },
                            ]}
                        >
                            {item?.value || ''}
                        </Text>

                        {isActive && (
                            <CheckCircleIcon
                                {...IconProps(17)}
                                fill={colors.np_orange}
                            />
                        )}

                        {idDistributorDesable && (
                            <Text
                                style={[
                                    styles.np_text,
                                    {
                                        fontSize: ms(12),
                                        color: colors.np_orange,
                                    },
                                ]}
                            >
                                Coming Soon...
                            </Text>
                        )}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default DropdownContent;
