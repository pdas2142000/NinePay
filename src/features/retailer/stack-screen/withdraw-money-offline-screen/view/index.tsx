/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Imports */
import useWithdrawMoneyOfflineViewModel from '../viewmodel/useWithdrawMoneyOfflineViewModel';
import {
    WithdrawAmountBuilder,
    WithdrawDetailsBuilder,
} from '../builder/withdrawMoneyOffline.builder';

/**Components */
import { ContentLayout } from '@layout';
import WalletBanner from '@comp/wallet-banner';
import SectionHeader from '@comp/section-header';
import { AmountInputForm } from '@formFields';
import { DropdownForm, InputForm } from '@formFields';
import Button from '@comp/button';

/**Images */
import SendMoneyBank from '@images/send-money.svg';

/**Styles */
import { WithdrawMoneyOfflineStyles as styles } from './styles';

const WithdrawMoneyOfflineScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        control,
        QUICK_AMOUNTS,
        handleAmountSelect,
        bankOptions,
        isBankListLoading,
        onSubmit,
        isWithdrawPending,
    } = useWithdrawMoneyOfflineViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Withdraw Money Offline',
                    onScroll,
                    scrollY,
                    scrollRef,
                    contentStyle: styles.np_container,
                    isScreenBack: true,
                }}
            >
                <View style={styles.np_form_content}>
                    <WalletBanner ImageComponent={SendMoneyBank} />
                    <SectionHeader
                        title="Withdraw Amount"
                        subtitle="Choose a quick amount or enter a custom value"
                        style={styles.np_section_heading}
                    />
                    {WithdrawAmountBuilder(control).map((item) => (
                        <AmountInputForm
                            key={item.name}
                            {...item}
                            quickAmounts={QUICK_AMOUNTS}
                            onQuickAmountSelect={handleAmountSelect}
                        />
                    ))}
                    <SectionHeader
                        title="Withdrawal Details"
                        subtitle="Select your bank and add withdrawal remarks"
                        style={styles.np_section_heading}
                    />
                    <View style={styles.np_details_form}>
                        {WithdrawDetailsBuilder(control, bankOptions).map(
                            (item) => {
                                if (item.type === 'dropdown') {
                                    return (
                                        <DropdownForm
                                            key={item.name}
                                            {...item}
                                        />
                                    );
                                }

                                return <InputForm key={item.name} {...item} />;
                            },
                        )}
                    </View>
                </View>
            </ContentLayout>
            <View
                style={[
                    styles.np_footer,
                    // { paddingBottom: Math.max(insets.bottom, 15) },
                ]}
            >
                <Button
                    title="Submit"
                    onPress={onSubmit}
                    loading={isWithdrawPending}
                    disabled={isBankListLoading || isWithdrawPending}
                    topMargin={0}
                />
            </View>
        </>
    );
};

export default WithdrawMoneyOfflineScreen;
