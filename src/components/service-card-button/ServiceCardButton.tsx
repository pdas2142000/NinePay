import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { colors, IconProps } from '../../theme';
import { ServiceCardStyles as styles } from './styles';

interface ServiceCardButtonProps {
    data: {
        id: number;
        title: string;
        icon: any;
        size: number;
    }[];
}

const ServiceCardButton: React.FC<ServiceCardButtonProps> = ({ data }) => {
    return (
        <View style={styles.container}>
            {data.map((item) => {
                const Icon = item.icon;

                return (
                    <TouchableOpacity
                        key={item.id}
                        activeOpacity={0.8}
                        style={styles.actionCard}
                    >
                        <Icon
                            {...IconProps(item.size)}
                            fill={colors.np_primary}
                        />
                        <Text
                            numberOfLines={1}
                            ellipsizeMode="tail"
                            minimumFontScale={0.8}
                            style={styles.actionText}
                        >
                            {item.title}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default ServiceCardButton;
