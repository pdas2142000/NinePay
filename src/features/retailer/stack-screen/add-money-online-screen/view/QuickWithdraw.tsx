import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { formatWithCommas } from '@utils';
import { QuickWithdrawProps } from '../model/addMoneyOnline.model';
import { AddMoneyOnlineStyles as styles } from './styles';

const QuickWithdraw: React.FC<QuickWithdrawProps> = ({
    QUICK_AMOUNTS,
    handleAmountSelect,
}) => {
    return (
        <View style={styles.np_amountContainer}>
            {QUICK_AMOUNTS.map((item) => (
                <Pressable
                    key={item.id}
                    style={styles.np_amountCard}
                    onPress={() => handleAmountSelect(item)}
                >
                    <Text style={styles.np_amountText}>
                        + ₹{formatWithCommas(item.amount)}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
};

export default QuickWithdraw;
