/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Local Import */
import QuickWithdraw from './QuickWithdraw';
import { OnlineAmountBuilder } from '../builder/add-money-online.builder';
import useAddMoneyOnlineViewModel from '../viewmodel/useAddMoneyOnlineViewModel';

/**Components */
import Button from '@comp/button';
import WalletBanner from '@comp/wallet-banner';
import { ContentLayout } from '@layout';
import { AmountInputForm } from '@formFields';

/**Styles */
import { AddMoneyOnlineStyles as styles } from './styles';
import { colors, IconProps, ms } from '@theme';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import LockOutline from '@svgs/lock-out.svg';
import InfoBanner from '@comp/info-banner';

/**Main Export */
const AddMoneyOnline: React.FC = () => {
    const {
        control,
        onScroll,
        scrollRef,
        scrollY,
        QUICK_AMOUNTS,
        handleAmountSelect,
        amount,
        onSubmit,
        isAirpayInitialPending,
    } = useAddMoneyOnlineViewModel();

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
                    <View style={styles.np_form_box}>
                        {OnlineAmountBuilder(control).map((item, index) => {
                            if (item.type === 'amount') {
                                return (
                                    <AmountInputForm key={index} {...item} />
                                );
                            }
                        })}
                        <QuickWithdraw
                            {...{
                                QUICK_AMOUNTS,
                                handleAmountSelect,
                            }}
                        />
                    </View>
                    <InfoBanner
                        {...{
                            info: 'All transactions are secure and encrypted. Your information is protected.',
                        }}
                    />
                </View>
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
            </View>
        </ContentLayout>
    );
};

export default AddMoneyOnline;
