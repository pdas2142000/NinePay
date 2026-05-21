/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useCallback, useState } from 'react';

/**Local Import */
import { WalletInfoCardStyle as styles } from './WalletInfoCardStyle';
import { colors, IconProps, ms } from '../../../../../theme';

/**Icons */
import MoneyIcon from '@svgs/shield-check.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import RupeeIcon from '@svgs/rupee.svg';
import AepsIcon from '@svgs/aeps.svg';
import DmtIcon from '@svgs/dmt.svg';
import AddIcon from '@svgs/add.svg';
import TransferIcon from '@svgs/transfer.svg';

/**Components */
import AnimateView from '../../../../../components/animate-view/AnimateView';
import ServiceCardButton from '../../../../../components/service-card-button/ServiceCardButton';
import Pulse from '../../../../../components/pluse/Pluse';

/**Main Export */
const WalletInfoCard: React.FC = () => {
    const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);

    const handleToggleBalance = useCallback(() => {
        setIsBalanceVisible((prev) => !prev);
    }, []);

    return (
        <View style={[styles.np_wallet_card_container]}>
            <AnimateView
                {...{
                    delay: 0,
                    duration: 400,
                    translateY: 15,
                }}
            >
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
            <View style={{ gap: 15, marginTop: ms(10) }}>
                <AnimateView
                    {...{
                        delay: 100,
                        duration: 450,
                        translateY: 20,
                    }}
                >
                    <View style={styles.np_wallet_card_amount_box}>
                        <RupeeIcon {...IconProps(25)} fill={colors.np_text} />
                        <Text style={styles.np_wallet_card_amount}>
                            {isBalanceVisible ? '10,000' : '*****'}
                        </Text>
                    </View>
                </AnimateView>
                <View style={styles.np_reserved_amount_box}>
                    <Pulse size={7} color={colors.np_orange} />
                    <Text style={styles.np_reserved_amount_text}>
                        Reserved amount: 2000/-
                    </Text>
                </View>
                <AnimateView
                    {...{
                        delay: 200,
                        duration: 500,
                        translateY: 25,
                        style: styles.np_services_box,
                    }}
                >
                    <ServiceCardButton
                        {...{
                            data: services,
                        }}
                    />
                </AnimateView>
            </View>
        </View>
    );
};

export default WalletInfoCard;

const services = [
    {
        id: 3,
        title: 'Add',
        icon: AddIcon,
        size: 21,
    },
    {
        id: 4,
        title: 'Transfer',
        icon: TransferIcon,
        size: 19,
    },
    {
        id: 1,
        title: 'AEPS',
        icon: AepsIcon,
        size: 20,
    },
    {
        id: 2,
        title: 'DMT',
        icon: DmtIcon,
        size: 19,
    },
];
