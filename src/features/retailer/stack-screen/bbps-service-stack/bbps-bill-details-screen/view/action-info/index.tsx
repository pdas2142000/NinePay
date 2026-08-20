/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Components */
import ActionListCard from '@comp/action-list-card';
import Button from '@comp/button';
import NoticeCard from '@comp/notice-card';

/**Icons */
import ShieldCheckIcon from '@svgs/shield-check-outline.svg';
import WalletIcon from '@svgs/wallet.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { ActionInfoStyles as styles } from './styles';

interface ActionInfoProps {
    formattedAmount: string;
    billerName: string;
    availableBalance: string;
    onConfirm: () => void;
    isPaymentPending: boolean;
}

const ActionInfo: React.FC<ActionInfoProps> = ({
    formattedAmount,
    billerName,
    availableBalance,
    onConfirm,
    isPaymentPending,
}) => {
    const renderRows = (rows: Array<{ label: string; value: string }>) => (
        <View style={styles.np_rows}>
            {rows.map((item, index) => (
                <View
                    key={`${item.label}-${index}`}
                    style={[
                        styles.np_detail_row,
                        index === rows.length - 1 && styles.np_last_row,
                    ]}
                >
                    <Text style={styles.np_detail_label}>{item.label}</Text>
                    <Text style={styles.np_detail_value}>{item.value}</Text>
                </View>
            ))}
        </View>
    );

    return (
        <View style={styles.np_confirmation_content}>
            <View style={styles.np_confirmation_amount_box}>
                <Text style={styles.np_confirmation_label}>Total payable</Text>
                <Text style={styles.np_confirmation_amount}>
                    {formattedAmount}
                </Text>
            </View>
            {renderRows([
                { label: 'Biller', value: billerName },
                { label: 'Payment source', value: 'NinePay Wallet' },
            ])}
            <NoticeCard
                title="Secure BBPS payment"
                description="Your payment request will be submitted securely through Bharat Connect."
                icon={
                    <ShieldCheckIcon
                        {...IconProps(16)}
                        fill={colors.np_primary}
                    />
                }
            />
            <ActionListCard
                title="NinePay Wallet"
                subtitle="Available balance"
                style={styles.np_confirmation_wallet_card}
                leading={
                    <WalletIcon {...IconProps(20)} fill={colors.np_orange} />
                }
                trailing={
                    <Text style={styles.np_confirmation_wallet_amount}>
                        {availableBalance}
                    </Text>
                }
            />
            <Button
                title="Confirm Payment"
                onPress={onConfirm}
                loading={isPaymentPending}
                disabled={isPaymentPending}
                topMargin={0}
            />
        </View>
    );
};

export default ActionInfo;
