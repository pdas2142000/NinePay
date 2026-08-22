/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Libraries */
import LinearGradient from 'react-native-linear-gradient';

/**Components */
import Button from '@comp/button';
import NoticeCard from '@comp/notice-card';

/**Icons */
import ShieldCheckIcon from '@svgs/shield-check-outline.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { ActionInfoStyles as styles } from './styles';
import Pulse from '@comp/pulse';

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
    const renderRows = (
        rows: Array<{
            label: string;
            value: string;
            emphasized?: boolean;
        }>,
    ) => (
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
                    <Text
                        style={[
                            styles.np_detail_value,
                            item.emphasized &&
                                styles.np_detail_value_emphasized,
                        ]}
                    >
                        {item.value}
                    </Text>
                </View>
            ))}
        </View>
    );

    return (
        <View style={styles.np_confirmation_content}>
            <LinearGradient
                colors={['#070D5B', '#252C7B', '#5558E8']}
                locations={[0, 0.58, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.np_confirmation_amount_box}
            >
                <View style={styles.np_decor_circle_one} />
                <View style={styles.np_decor_circle_two} />
                <View style={styles.np_decor_pill} />
                <LinearGradient
                    colors={[
                        'rgba(255,255,255,0)',
                        'rgba(255,255,255,0.10)',
                        'rgba(255,255,255,0)',
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.np_decor_shine}
                />
                <View style={styles.np_confirmation_top_row}>
                    <View style={styles.np_confirmation_amount_copy}>
                        <Text style={styles.np_confirmation_label}>
                            You are paying
                        </Text>
                        <Text style={styles.np_confirmation_amount}>
                            {formattedAmount}
                        </Text>
                    </View>
                    <View style={styles.np_ready_badge}>
                        <Pulse
                            {...{
                                color: colors.np_green_light,
                                size: 5,
                            }}
                        />
                        <Text style={styles.np_ready_text}>Ready to pay</Text>
                    </View>
                </View>
                <View style={styles.np_confirmation_divider} />
                <View style={styles.np_confirmation_biller_row}>
                    <Text style={styles.np_confirmation_biller_label}>
                        Paying to
                    </Text>
                    <Text
                        style={styles.np_confirmation_biller}
                        numberOfLines={2}
                    >
                        {billerName}
                    </Text>
                </View>
            </LinearGradient>
            {renderRows([
                { label: 'Payment source', value: 'NinePay Wallet' },
                {
                    label: 'Available balance',
                    value: availableBalance,
                    emphasized: true,
                },
            ])}
            <NoticeCard
                title="Secure and safe payment"
                description="Your payment request will be submitted securely through Bharat Connect."
                icon={
                    <ShieldCheckIcon
                        {...IconProps(16)}
                        fill={colors.np_primary}
                    />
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
