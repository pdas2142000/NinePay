/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletFundsStyles as styles } from './styles';
import useWalletFundsViewModel from '@viewmodels/content-viewmodels/wallet/useWalletFundsViewModel';
import { colors, IconProps } from '../../../../../../theme';
import QuickWithdraw from './QuickWithdraw';

/**Components */
import ContentLayout from '../../../../../../components/layout/content-layout/ContentLayout';
import { AddMoneyBuilder } from '../../../../../../components/forms/core/form-builders';
import { InputForm } from '../../../../../../components/forms/fields';
import DropdownForm from '../../../../../../components/forms/fields/dropdown-form/DropdownForm';
import ListHeader from '../../../../../../components/common/list-header/ListHeader';
import Button from '@comp/button/Button';
import WalletBanner from '@comp/wallet-banner/WalletBanner';

/**Icons */
import ShieldCheckIcon from '@svgs/shield-check.svg';

/**Mian Export */
const WalletFundsScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        headerName,
        control,
        onSubmit,
        QUICK_AMOUNTS,
        handleAmountSelect,
        selectedAmount,
        type,
    } = useWalletFundsViewModel();

    return (
        <ContentLayout
            {...{
                screenName: headerName ?? '--',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_container}>
                <WalletBanner
                    {...{
                        imageUri:
                            type === 'ADD_MONEY'
                                ? require('@images/add-money.png')
                                : require('@images/send-money.png'),
                        title:
                            type === 'ADD_MONEY'
                                ? `Instantly add money\nto your wallet.`
                                : `Send your wallet balance\nto your bank account.`,
                    }}
                />
                <QuickWithdraw
                    {...{
                        QUICK_AMOUNTS,
                        handleAmountSelect,
                        selectedAmount,
                    }}
                />
                <View style={styles.np_formContainer}>
                    {AddMoneyBuilder(control as any, type).map(
                        (item, index) => {
                            if (item.type === 'text') {
                                return (
                                    <View key={item.name ?? `text-${index}`}>
                                        <ListHeader
                                            title="Enter Amount"
                                            isRightView={false}
                                        />
                                        <InputForm {...item} />
                                    </View>
                                );
                            }
                            if (item.type === 'dropdown') {
                                return (
                                    <View
                                        style={styles.np_dropdown_box}
                                        key={item.name ?? `dropdown-${index}`}
                                    >
                                        <ListHeader
                                            title={
                                                type === 'ADD_MONEY'
                                                    ? 'Payment Method'
                                                    : 'Select Bank'
                                            }
                                            isRightView={false}
                                        />
                                        <DropdownForm {...item} />
                                    </View>
                                );
                            }
                            return null;
                        },
                    )}
                </View>

                <View style={styles.np_bottom_space}>
                    <Button
                        {...{
                            title:
                                type === 'ADD_MONEY'
                                    ? 'Add Money to Wallet'
                                    : 'Withdraw Money',
                            onPress: onSubmit,
                            loading: false,
                            disabled: false,
                        }}
                    />
                    <View style={styles.np_bottom_box}>
                        <ShieldCheckIcon
                            {...IconProps(15)}
                            fill={colors.np_primary}
                        />
                        <Text style={styles.np_bottom_text}>
                            100% Safe and Secure Payment
                        </Text>
                    </View>
                </View>
            </View>
        </ContentLayout>
    );
};

export default WalletFundsScreen;
