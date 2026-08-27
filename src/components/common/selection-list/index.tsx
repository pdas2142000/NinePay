/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Components */
import ImageBox from '@comp/image-box';

/**Icons */
import CheckCircle from '@svgs/check-circle.svg';
import CircleIcon from '@svgs/circle.svg';

/**Styles */
import { SelectionListStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

/**Types */
interface SelectionListProps {
    imageUrl?: string;
    ImageIcon?: React.ComponentType<any>;
    title: string;
    subTitle: string;
    isSelected: boolean;
    onPress: () => void;
    imageStyle?: any;
}

const SelectionList: React.FC<SelectionListProps> = ({
    imageUrl,
    ImageIcon,
    title,
    subTitle,
    isSelected,
    onPress,
    imageStyle,
}) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={[
                styles.np_selection_list,
                isSelected && styles.np_active_container,
            ]}
        >
            <View style={styles.np_selection_left_box}>
                <View
                    style={[
                        styles.np_image_box,
                        isSelected && styles.np_active_image_box,
                    ]}
                >
                    {ImageIcon ? (
                        <ImageIcon width="100%" height="100%" />
                    ) : (
                        <ImageBox
                            source={imageUrl}
                            resizeMode="contain"
                            imageStyle={imageStyle}
                        />
                    )}
                </View>
                <View style={styles.np_text_box}>
                    <Text
                        style={[
                            styles.np_title,
                            isSelected && styles.np_active_text,
                        ]}
                    >
                        {title}
                    </Text>
                    <Text
                        style={[
                            styles.np_sub_title,
                            isSelected && styles.np_active_text,
                        ]}
                    >
                        {subTitle}
                    </Text>
                </View>
            </View>
            {isSelected ? (
                <CheckCircle {...IconProps(17)} fill={colors.np_orange} />
            ) : (
                <CircleIcon
                    {...IconProps(17)}
                    fill={colors.np_primary + '33'}
                />
            )}
        </TouchableOpacity>
    );
};

export default SelectionList;
