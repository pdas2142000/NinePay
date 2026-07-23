import { View } from 'react-native';
import React from 'react';
import { AddMoneyOnlineStyles as styles } from './styles';
import WalletBanner from '@comp/wallet-banner/WalletBanner';
import AmountInputForm from '@formsField/amount-input-form/AmountInputForm';
import { OnlineAmountBuilder } from '../builder';
import AddMoneyOnlineViewModel from '../viewmodel/addMoneyOnlineViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import QuickWithdraw from './QuickWithdraw';
import Button from '@comp/button/Button';

const AddMoneyOnline: React.FC = () => {
    const {
        control,
        onScroll,
        scrollRef,
        scrollY,
        QUICK_AMOUNTS,
        handleAmountSelect,
        selectedAmount,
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
            <View style={styles.np_form_content_box} >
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
            <Button
                {...{
                    title: 'Continue',
                    onPress: () => {},
                }}
            />
        </ContentLayout>
    );
};

export default AddMoneyOnline;
