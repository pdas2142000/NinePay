import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { DropdownContentStyles as styles } from './styles';
import CheckCircleIcon from '@svgs/check-circle.svg';
import { colors, IconProps } from '../../../theme';

interface DropdownItem {
    id: string;
    value: string;
}

interface DropdownContentProps {
    onChange: (item: DropdownItem) => void;
    setShowRoleModal: React.Dispatch<React.SetStateAction<boolean>>;
    selectItem?: DropdownItem;
    options: DropdownItem[];
}
const DropdownContent: React.FC<DropdownContentProps> = ({
    onChange,
    setShowRoleModal,
    selectItem,
    options,
}) => {
    const onSelectItem = (item: DropdownItem) => {
        onChange(item);
        setTimeout(() => setShowRoleModal(false), 200);
    };

    return (
        <View style={styles.np_dropdown_content}>
            {options?.map((item, index) => {
                const isActive = selectItem?.id === item?.id;
                return (
                    <TouchableOpacity
                        key={item?.id || index}
                        style={[
                            styles.np_dropdown_item,
                            {
                                backgroundColor: isActive
                                    ? colors.np_orange + '0D'
                                    : colors.np_white,
                            },
                        ]}
                        onPress={() => onSelectItem(item)}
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
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default DropdownContent;
