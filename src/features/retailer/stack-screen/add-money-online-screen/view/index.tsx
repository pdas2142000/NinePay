/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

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
import ImageBox from '@comp/image-box';
import RightIcon from '@svgs/angle-right.svg';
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
                <View style={styles.np_gitway_box}>
                    <TouchableOpacity
                        style={styles.np_gitway_content}
                        activeOpacity={0.8}
                        onPress={openModel}
                    >
                        <View style={styles.np_gitway_content_box}>
                            <View style={styles.np_gitway_image_box}>
                                <ImageBox
                                    {...{
                                        source: require('@images/credit-card.png'),
                                        resizeMode: 'center',
                                        imageStyle: styles.np_gitway_image,
                                    }}
                                />
                            </View>
                            <View style={styles.np_gitway_text_box}>
                                <Text style={styles.np_gitway_header}>
                                    Add Using
                                </Text>
                                <View style={styles.np_gitway_sub_box}>
                                    <Text
                                        style={styles.np_gitway_title}
                                        numberOfLines={1}
                                    >
                                        {selectItem?.title ?? 'Airpay'}
                                    </Text>
                                    <Text
                                        style={styles.np_gitway_subtitle}
                                        numberOfLines={1}
                                        ellipsizeMode="tail"
                                    >
                                        {selectItem
                                            ? `(${selectItem.subtitle})`
                                            : '(Choose Method)'}
                                    </Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.np_gitway_right_box}>
                            <Text style={styles.np_gitway_change_text}>
                                Change
                            </Text>
                            <RightIcon
                                {...IconProps(15)}
                                fill={colors.np_primary}
                            />
                        </View>
                    </TouchableOpacity>
                    <View style={styles.np_gitway_info}>
                        <View style={styles.np_gitway_info_box}>
                            <ShildCheck
                                {...IconProps(14)}
                                fill={colors.np_primary}
                            />
                            <Text style={styles.np_gitway_info_text}>
                                Secure Payment Gateway
                            </Text>
                        </View>
                        <View style={styles.np_gitway_info_box}>
                            <Text style={styles.np_gitway_authenticate_text}>
                                PCI DSS Compliant
                            </Text>
                            <ShildCheck
                                {...IconProps(14)}
                                fill={colors.np_green}
                            />
                        </View>
                    </View>
                </View>
            </View>
            <>
                <Button
                    {...{
                        onPress: onPayment,
                        isCustom: true,
                        loading: isPaymentInitialPending,
                        disabled: isPaymentInitialPending,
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
            </>
            <ActionModal
                {...{
                    isModalVisible: methordModel,
                    setIsModalVisible: setMethordModel,
                    header: 'Select Method',
                    onCloseModal: () => setMethordModel(false),
                }}
            >
                <View style={styles.np_methord_box}>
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
                                        imageStyle: styles.np_methord_image,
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
