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
import ActionListCard from '@comp/action-list-card';
import NoticeCard from '@comp/notice-card';
import SectionHeader from '@comp/section-header';
import { ContentLayout } from '@layout';
import { AmountInputForm } from '@formFields';

/**Styles */
import { AddMoneyOnlineStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import LockOutline from '@svgs/lock-out.svg';
import ImageBox from '@comp/image-box';
import ShildCheck from '@svgs/shield-check-outline.svg';
import ActionModal from '@comp/action-modal';
import SelectionList from '@comp/selection-list';
import { MethordDataType } from '../model/addMoneyOnline.model';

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
        onPayment,
        isPaymentInitialPending,

        //model
        MethordData,
        methordModel,
        openModel,
        selectItem,
        setSelectItem,
        setMethordModel,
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
                <WalletBanner imageUri={require('@images/add-money.png')} />
                <SectionHeader
                    title="Enter Amount"
                    subtitle="Choose a quick amount or enter a custom value"
                    style={styles.np_section_heading}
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
                </View>
                <SectionHeader
                    title="Payment Method"
                    subtitle="Choose how you want to add money"
                    style={styles.np_section_heading}
                />
                <ActionListCard
                    title={selectItem?.title ?? 'Airpay'}
                    subtitle={selectItem?.subtitle ?? 'Choose payment method'}
                    onPress={openModel}
                    accessibilityLabel="Change payment method"
                    leading={
                        <View style={styles.np_gateway_logo}>
                            <ImageBox
                                source={require('@images/credit-card.png')}
                                resizeMode="contain"
                            />
                        </View>
                    }
                    trailing={
                        <Text style={styles.np_gitway_change_text}>Change</Text>
                    }
                    showChevron
                    highlighted
                />
                <NoticeCard
                    title="Secure Payment Gateway"
                    description="Your payment is encrypted and PCI DSS compliant."
                    icon={
                        <ShildCheck
                            {...IconProps(16)}
                            fill={colors.np_primary}
                        />
                    }
                    style={styles.np_payment_notice}
                />
            </View>
            <Button
                {...{
                    onPress: onPayment,
                    isCustom: true,
                    loading: isPaymentInitialPending,
                    disabled: isPaymentInitialPending,
                }}
            >
                <View style={styles.np_button}>
                    <LockOutline {...IconProps(16)} fill={colors.np_white} />
                    <View style={styles.np_button_text_box}>
                        <Text style={styles.np_button_text}>
                            Continue to Pay
                        </Text>
                        <RupeeIcon {...IconProps(10)} fill={colors.np_white} />
                        <Text style={styles.np_button_text}>
                            {Number(amount || 0).toLocaleString('en-IN', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            })}
                        </Text>
                    </View>
                </View>
            </Button>
            <ActionModal
                {...{
                    isModalVisible: methordModel,
                    setIsModalVisible: setMethordModel,
                    header: 'Select Method',
                    onCloseModal: () => setMethordModel(false),
                }}
            >
                <View style={[styles.np_methord_box]}>
                    {MethordData?.map(
                        (item: MethordDataType, index: number) => {
                            return (
                                <SelectionList
                                    key={index}
                                    {...{
                                        imageUrl: item.url,
                                        title: item.title,
                                        subTitle: item.subtitle,
                                        isSelected: selectItem?.id === item.id,
                                        onPress: () => {
                                            setSelectItem(item);
                                            setTimeout(
                                                () => setMethordModel(false),
                                                300,
                                            );
                                        },
                                    }}
                                />
                            );
                        },
                    )}
                </View>
            </ActionModal>
        </ContentLayout>
    );
};

export default AddMoneyOnline;
