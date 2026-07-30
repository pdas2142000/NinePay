import { Text, View } from 'react-native';
import React from 'react';
import { AddMoneyOnlineStyles as styles } from './styles';
import WalletBanner from '@comp/wallet-banner/WalletBanner';
import AmountInputForm from '@formsField/amount-input-form/AmountInputForm';
import { OnlineAmountBuilder } from '../builder';
import AddMoneyOnlineViewModel from '../viewmodel/addMoneyOnlineViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import QuickWithdraw from './QuickWithdraw';
import Button from '@comp/button/Button';
import ShieldCheck from '@svgs/shield-check.svg';
import { colors, IconProps, ms } from '../../../../../../theme';
import LockOutline from '@svgs/lock_out.svg';
import RupeeIcon from '@svgs/rupee.svg';

const AddMoneyOnline: React.FC = () => {
    const {
        control,
        onScroll,
        scrollRef,
        scrollY,
        QUICK_AMOUNTS,
        handleAmountSelect,
        selectedAmount,
        amount,
        onSubmit,
        isAirpayInitialPending,
    } = AddMoneyOnlineViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Add Money Online',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_form_content_box}>
                <WalletBanner
                    {...{
                        imageUri: require('@images/add-money.png'),
                        title: `Instantly add money\nto your wallet.`,
                    }}
                />
                <View style={styles.np_deposit_form}>
                    {OnlineAmountBuilder(control).map((item, index) => {
                        if (item.type === 'amount') {
                            return <AmountInputForm key={index} {...item} />;
                        }
                    })}
                </View>
                <QuickWithdraw
                    {...{
                        QUICK_AMOUNTS,
                        handleAmountSelect,
                        selectedAmount,
                    }}
                />
            </View>
            <View style={styles.np_qr_footer_box}>
                <Button
                    {...{
                        onPress: onSubmit,
                        isCustom: true,
                        loading: isAirpayInitialPending,
                        disabled: isAirpayInitialPending,
                    }}
                >
                    <View style={styles.np_button}>
                        <LockOutline
                            {...IconProps(16)}
                            fill={colors.np_white}
                        />
                        <View style={styles.np_button_text_box}>
                            <Text
                                style={[
                                    styles.np_button_text,
                                    { marginRight: ms(5) },
                                ]}
                            >
                                Continue to Pay
                            </Text>
                            <RupeeIcon
                                {...IconProps(10)}
                                fill={colors.np_white}
                            />
                            <Text
                                style={[
                                    styles.np_button_text,
                                    { marginLeft: ms(1), marginTop: ms(-1) },
                                ]}
                            >
                                {amount}.00
                            </Text>
                        </View>
                    </View>
                </Button>
                <View style={styles.np_qr_footer}>
                    <ShieldCheck {...IconProps(17)} fill={colors.np_primary} />
                    <Text
                        style={[
                            styles.np_account_type,
                            styles.np_qr_footer_text,
                        ]}
                    >
                        Safe and Secure Payment.
                    </Text>
                </View>
            </View>
        </ContentLayout>
    );
};

export default AddMoneyOnline;
