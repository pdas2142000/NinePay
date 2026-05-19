import { Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { HomeHeaderSwapperStyles as styles } from './HomeHeaderSwapperStyles';
import ImageBox from '../../../../../components/image-box/ImageBox';
import RupeeIcon from '@svgs/rupee.svg';
import { colors, IconProps } from '../../../../../theme';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import WalletIcon from '@svgs/wallet.svg';

const HomeHeaderSwapper: React.FC = () => {
    const [showAmount, setShowAmount] = useState<boolean>(true);
    const toggleAmount = () => {
        setShowAmount(!showAmount);
    };
    return (
        <View style={styles.np_container}>
            <ImageBox
                {...{
                    source: require('@images/banner.png'),
                    resizeMode: 'cover',
                }}
            />
            <View style={styles.np_swapper_box}>
                <View style={styles.np_swapper_content}>
                    <View style={styles.np_swapper_header}>
                        <View style={styles.np_swapper_header_left}>
                            <RupeeIcon
                                {...IconProps(26)}
                                fill={colors.np_white}
                            />
                            <Text style={styles.np_swapper_header_text}>
                                {showAmount ? '10,000' : '*****'}
                            </Text>
                        </View>
                        <View style={styles.np_swapper_header_icon_box}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.np_btn_box}
                                onPress={toggleAmount}
                            >
                                {showAmount ? (
                                    <ViewSlashIcon
                                        {...IconProps(20)}
                                        fill={colors.np_white}
                                    />
                                ) : (
                                    <ViewIcon
                                        {...IconProps(18)}
                                        fill={colors.np_white}
                                    />
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.np_btn_box}
                            >
                                <WalletIcon
                                    {...IconProps(20)}
                                    fill={colors.np_white}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.np_btn_box}
                    >
                        <Text>n</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default HomeHeaderSwapper;
