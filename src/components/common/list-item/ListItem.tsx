/**React Imports */
import { View, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { ListItemStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';
import ImageBox from '@comp/image-box/ImageBox';

/**Types */
interface ListItemProps {
    children: React.ReactNode;
    isLeftBoxShow?: boolean;
    onPress?: () => void;
    isDesable?: boolean;
    data?: any;
    isImage?: boolean;
    imageUrl?: string;
    isIconShow?: boolean;
    iconSize?: number;
    iconColor?: string;
    BoxIcon?: any;
}

/**Main Export */
const ListItem: React.FC<ListItemProps> = ({
    children,
    isLeftBoxShow = false,
    onPress,
    isDesable = false,
    data,
    isImage,
    imageUrl,
    isIconShow,
    iconSize = 20,
    iconColor = colors.np_primary,
    BoxIcon,
}) => {
    const Icon = data?.Icon;
    const size = data?.size ?? 20;
    const color = data?.color ?? colors.np_primary;
    const SourceType =
        data?.SourceType === 'ADMIN_CREDIT' ||
        data?.SourceType === 'ADMIN_DEBIT'
            ? 'ADMIN'
            : data?.sourceType;

    return (
        <TouchableOpacity
            style={styles.np_list_box}
            activeOpacity={0.8}
            onPress={onPress}
            disabled={isDesable}
        >
            {isLeftBoxShow && (
                <View style={styles.np_list_icon_box}>
                    {isImage ? (
                        <ImageBox
                            {...{
                                source: imageUrl,
                                resizeMode: 'contain',
                            }}
                        />
                    ) : isIconShow ? (
                        <BoxIcon {...IconProps(iconSize)} fill={iconColor} />
                    ) : (
                        <Icon {...IconProps(size)} fill={color} />
                    )}
                    {SourceType === 'ADMIN' && (
                        <View style={styles.np_cover_box}>
                            <View style={styles.np_badge}>
                                <ImageBox
                                    {...{
                                        source: require('@images/Logo.png'),
                                        resizeMode: 'contain',
                                    }}
                                />
                            </View>
                        </View>
                    )}
                </View>
            )}
            {children}
        </TouchableOpacity>
    );
};

export default ListItem;
