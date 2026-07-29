import { Text, View } from 'react-native';
import React from 'react';
import usePaymentStatusViewmodel from '../viewmodel/usePaymentStatusViewmodel';
import { PaymentStatusScreenStyles as styles } from './styles';
import ContentLayout from '@layout/content-layout/ContentLayout';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import { AccountInfoRow } from '../../../../../components/modal-content/account-qr-details-content';

interface PaymentStatusScreenProps {
    route: {
        params: {
            orderId: string;
        };
    };
}

const PaymentStatusScreen: React.FC<PaymentStatusScreenProps> = ({ route }) => {
    const { onScroll, scrollRef, scrollY } = usePaymentStatusViewmodel();
    const accountDetails = [
        {
            label: 'Amount',
            value: '1,050.00',
            status: 'success',
        },
        {
            label: 'Transaction ID',
            value: '1234567890',
            isCopy: true,
        },
        {
            label: 'Date & Time',
            value: '28 Dec 2022, 10:00 AM',
        },
    ];
    console.log('route.params.orderId', route.params.orderId);

    return (
        <ContentLayout
            {...{
                screenName: 'Payment Successful!',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
            }}
        >
            <View style={styles.np_container_wrapper}>
                <View style={styles.np_anim_box}>
                    <AnimatedLottie
                        {...{
                            source: require('../../../../../assets/animation/trans_success.json'),
                        }}
                    />
                </View>
                <View style={styles.np_text_box}>
                    <Text style={styles.np_text}>
                        Your payment has beed processed successfully
                    </Text>
                </View>
                <View style={styles.np_transaction_box}>
                    {accountDetails.map((item, index) => (
                        <AccountInfoRow
                            key={item.label}
                            {...{
                                label: item.label ?? '',
                                value: item.value ?? '',
                                showDivider:
                                    index !== accountDetails.length - 1,
                                handleCopy: (text: string) => console.log(text),
                                type: 'PAYMENT_STATUS',
                                isCopy: item.isCopy,
                                status: item.status,
                            }}
                        />
                    ))}
                </View>
                <View style={styles.np_info_wrapper_box}>
                    <View style={styles.np_info_box}>
                        <Text>helo</Text>
                    </View>
                    <View style={styles.np_info_box}>
                        <Text>helo</Text>
                    </View>
                </View>
            </View>
        </ContentLayout>
    );
};

export default PaymentStatusScreen;
