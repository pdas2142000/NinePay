/**React Imports */
import React from 'react';
import { View, Text, Pressable } from 'react-native';

/**Styles */
import { AddMoneyOnlineStyles as styles } from './styles';
import { colors, IconProps } from '../../../../../../theme';

/**Local Import */
import { QuickWithdrawProps } from '../model/addMoneyOnline.model';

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
