/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { navigate } from '@navigation/navigationService';

/**Context */
import { useToast } from '@store/toast/toast.selector';
import { useWalletAccessStore } from '@store/wallet/walletAccess.store';

/**Icons */
import AddMoneyIcon from '@svgs/wallet/add-money.svg';
import DepositIcon from '@svgs/dmt.svg';
import WithdrawIcon from '@svgs/wallet/withdraw.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { HomeWalletQuickActionsStyles as styles } from './styles';

type QuickAction = {
    id: string;
    title: string;
    Icon: React.ElementType;
    onPress: () => void;
};

const HomeWalletQuickActions: React.FC = () => {
    const { showToast } = useToast();
    const checkWalletAccess = useWalletAccessStore(
        (state) => state.checkWalletAccess,
    );

    const actions: QuickAction[] = [
        {
            id: 'add-money-online',
            title: 'Add Money Online',
            Icon: AddMoneyIcon,
            onPress: () => navigate('AddMoneyOnline'),
        },
        {
            id: 'add-money-offline',
            title: 'Add Money Offline',
            Icon: DepositIcon,
            onPress: () => navigate('AddMoneyOfflineScreen'),
        },
        {
            id: 'withdraw-money-online',
            title: 'Withdraw Online',
            Icon: WithdrawIcon,
            onPress: () => showToast('info', 'Work in progress'),
        },
        {
            id: 'withdraw-money-offline',
            title: 'Withdraw Offline',
            Icon: DepositIcon,
            onPress: () => navigate('WithdrawMoneyOfflineScreen'),
        },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.grid}>
                {actions.map(({ id, title, Icon, onPress }) => (
                    <TouchableOpacity
                        key={id}
                        activeOpacity={0.8}
                        style={styles.actionItem}
                        onPress={() => {
                            if (!checkWalletAccess()) return;
                            onPress();
                        }}
                        accessibilityRole="button"
                        accessibilityLabel={title}
                    >
                        <View style={styles.iconBox}>
                            <Icon {...IconProps(20)} fill={colors.np_primary} />
                        </View>

                        <Text style={styles.actionTitle} numberOfLines={2}>
                            {title}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

export default HomeWalletQuickActions;
