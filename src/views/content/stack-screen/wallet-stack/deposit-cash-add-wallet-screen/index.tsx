import { View } from 'react-native';
import React from 'react';
import { DepositCashAddToWalletScreenStyles as styles } from './styles';
import ContentLayout from '../../../../../components/layout/content-layout/ContentLayout';
import useDepositCashAddToWalletViewModel from '../../../../../viewmodels/content-viewmodels/wallet/useDepositCashAddToWalletViewModel';
import WalletBanner from '../../../../../components/common/wallet-banner/WalletBanner';
import { AmountBuilder } from '../../../../../components/forms/core/form-builders';
import AmountInputForm from '../../../../../components/forms/fields/amount-input-form/AmountInputForm';

const DepositCashAddToWalletScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY, control } =
        useDepositCashAddToWalletViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Deposit Cash & Add to Wallet',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_wrapper}>
                <WalletBanner
                    {...{
                        imageUri: require('@images/send-money.png'),
                        title: `Deposit cash and\nadd it to your wallet.`,
                    }}
                />
                <View style={styles.np_deposit_form}>
                    {AmountBuilder(control).map((item, index) => {
                        if (item.type === 'amount') {
                            return <AmountInputForm key={index} {...item} />;
                        }
                    })}
                </View>
            </View>
        </ContentLayout>
    );
};

export default DepositCashAddToWalletScreen;
