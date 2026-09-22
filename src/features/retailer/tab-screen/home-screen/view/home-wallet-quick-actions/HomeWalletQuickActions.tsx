/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Libraries */
import LinearGradient from 'react-native-linear-gradient';

/**Local Import */
import { navigate } from '@navigation/navigationService';

/**Context */
import { useToast } from '@store/toast/toast.selector';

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
                        onPress={onPress}
                        accessibilityRole="button"
                        accessibilityLabel={title}
                    >
                        <LinearGradient
                            colors={['#070d5bdf', '#252c7be0', '#5557e8e9']}
                            locations={[0, 0.58, 1]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.iconBox}
                        >
                            <View
                                pointerEvents="none"
                                style={styles.iconGlow}
                            />
                            <Icon {...IconProps(20)} fill={colors.np_white} />
                        </LinearGradient>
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
