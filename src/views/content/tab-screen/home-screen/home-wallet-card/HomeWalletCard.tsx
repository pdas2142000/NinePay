import { View, Text, TouchableOpacity } from 'react-native';
import React, { useCallback, useState } from 'react';
import { HomeWalletCardStyles as styles } from './HomeWalletCardStyle';
import MoneyIcon from '@svgs/shield-check.svg';
import { colors, IconProps } from '../../../../../theme';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import RupeeIcon from '@svgs/rupee.svg';
import AepsIcon from '@svgs/aeps.svg';
import DmtIcon from '@svgs/dmt.svg';
import AddIcon from '@svgs/add.svg';
import TransferIcon from '@svgs/transfer.svg';
import AnimateView from '../../../../../components/animate-view/AnimateView';

interface HomeWalletCardProps {
    showShadow?: boolean;
}

const HomeWalletCard: React.FC<HomeWalletCardProps> = ({ showShadow }) => {
    const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);

    const handleToggleBalance = useCallback(() => {
        setIsBalanceVisible((prev) => !prev);
    }, []);

    return (
        <View
            style={[
                styles.np_wallet_card_container,
                showShadow && styles.np_wallet_card_shadow,
            ]}
        >
            <AnimateView delay={0} duration={400} translateY={15}>
                <View style={styles.np_card_header_box}>
                    <View style={styles.np_wallet_card_header}>
                        <MoneyIcon
                            {...IconProps(11)}
                            fill={colors.np_primary}
                        />
                        <Text style={styles.np_wallet_card_text}>
                            Available Balance
                        </Text>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={handleToggleBalance}
                        style={styles.np_balance_view}
                    >
                        {isBalanceVisible ? (
                            <ViewSlashIcon
                                {...IconProps(18)}
                                fill={colors.np_primary}
                            />
                        ) : (
                            <ViewIcon
                                {...IconProps(15)}
                                fill={colors.np_primary}
                            />
                        )}
                    </TouchableOpacity>
                </View>
            </AnimateView>

            {/* AMOUNT ANIMATION */}
            <AnimateView delay={100} duration={450} translateY={20}>
                <View style={styles.np_wallet_card_amount_box}>
                    <RupeeIcon {...IconProps(21)} fill={colors.np_text} />
                    <Text style={styles.np_wallet_card_amount}>
                        {isBalanceVisible ? '10,000' : '*****'}
                    </Text>
                </View>
            </AnimateView>

            {/* SERVICES GRID ANIMATION */}
            <AnimateView delay={200} duration={500} translateY={25}>
                <View style={styles.container}>
                    {services.map((item) => {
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
            </AnimateView>
        </View>
    );
};

export default HomeWalletCard;

const services = [
    {
        id: 3,
        title: 'Add',
        icon: AddIcon,
        size: 22,
    },
    {
        id: 4,
        title: 'Transfer',
        icon: TransferIcon,
        size: 20,
    },
    {
        id: 1,
        title: 'AEPS',
        icon: AepsIcon,
        size: 22,
    },
    {
        id: 2,
        title: 'DMT',
        icon: DmtIcon,
        size: 20,
    },
];
