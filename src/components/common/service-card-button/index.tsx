/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import {
    navigate,
    RootStackParamList,
} from '@navigation/navigationService';

/**Context */
import { useToast } from '@store/toast/toast.selector';

/**Styles */
import { colors, IconProps } from '@theme';
import { ServiceCardStyles as styles } from './styles';

/***Types */
interface ServiceCardButtonProps {
    data: {
        id: number;
        title: string;
        icon: any;
        size: number;
        screenName?: keyof RootStackParamList;
        param?: {
            [key: string]: any;
        };
        isWIP?: boolean;
    }[];
}

/**Main Export */
const ServiceCardButton: React.FC<ServiceCardButtonProps> = ({ data }) => {
    const NavigateToScreen = (
        screenName?: keyof RootStackParamList,
        params?: Record<string, any>,
    ) => {
        if (screenName) {
            navigate(screenName, params);
        }
    };

    const { showToast } = useToast();

    return (
        <View style={styles.np_container}>
            {data.map((item) => {
                const Icon = item.icon;

                return (
                    <TouchableOpacity
                        key={item.id}
                        activeOpacity={0.5}
                        style={styles.np_action_card}
                        onPress={() => {
                            NavigateToScreen(item?.screenName, item?.param);
                            if (item?.isWIP) {
                                showToast('info', 'Work in progress');
                            }
                        }}
                    >
                        <Icon
                            {...IconProps(item.size)}
                            fill={colors.np_primary}
                        />
                        <Text
                            ellipsizeMode="tail"
                            minimumFontScale={0.8}
                            style={styles.np_action_text}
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
