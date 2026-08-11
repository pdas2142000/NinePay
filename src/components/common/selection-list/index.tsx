/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import*/
import { SelectionListStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

/**Components */
import ImageBox from '@comp/image-box';

/**Icons */
import CheckCircle from '@svgs/check-circle.svg';
import CircleIcon from '@svgs/circle.svg';

/**Types */
interface SelectionListProps {
    imageUrl: string;
    title: string;
    subTitle: string;
    isSelected: boolean;
    onPress: () => void;
    imageStyle?: any;
}

const SelectionList: React.FC<SelectionListProps> = ({
    imageUrl,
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
                    <ImageBox
                        {...{
                            source: imageUrl,
                            resizeMode: 'contain',
                            imageStyle,
                        }}
                    />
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
