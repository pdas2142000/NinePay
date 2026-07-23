/**React Imports */
import { View, Text, Pressable } from 'react-native';
import React from 'react';
import { colors, IconProps } from '../../../../../../theme';
import { AddMoneyOnlineStyles as styles } from './styles';

/**Local Import */

interface QuickAmount {
    id: string;
    amount?: number;
    title?: string;
    icon: React.FC<any>;
    size: number;
    isCustom?: boolean;
}

type QuickWithdrawProps = {
    selectedAmount: string;
    QUICK_AMOUNTS: QuickAmount[];
    handleAmountSelect: (item: QuickAmount) => void;
};

/**Mian Export */
const QuickWithdraw: React.FC<QuickWithdrawProps> = ({
    selectedAmount,
    QUICK_AMOUNTS,
    handleAmountSelect,
}) => {
    return (
        <View style={styles.np_amountContainer}>
            {QUICK_AMOUNTS.map((item) => {
                const isSelected = selectedAmount === item.id;
                const Icon = item.icon;

                return (
                    <Pressable
                        key={item.id}
                        style={[
                            styles.np_amountCard,
                            item.isCustom && styles.np_customCard,
                            isSelected && styles.np_amountCardActive,
                        ]}
                        onPress={() => handleAmountSelect(item)}
                    >
                        <View style={styles.np_iconWrapper}>
                            <Icon
                                {...IconProps(item.size)}
                                fill={colors.np_primary}
                            />
                        </View>

                        {item.isCustom ? (
                            <Text style={styles.np_customText}>
                                {item.title}
                            </Text>
                        ) : (
                            <Text style={styles.np_amountText}>
                                ₹{item.amount}
                            </Text>
                        )}
                    </Pressable>
                );
            })}
        </View>
    );
};

export default QuickWithdraw;
