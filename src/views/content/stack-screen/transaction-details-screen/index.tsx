/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import TransactionDetailsViewModel from '@viewmodels/content-viewmodels/transaction-details/TransactionDetailsViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { TransactionDetailsScreenStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';

/**Components */
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import DetailsIcon from '@svgs/category.svg';

/**Main Export */
const TransactionDetailsScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        transactionDetailsArray,
        TransactionDetails,
    } = TransactionDetailsViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Details',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                enableRefresh: false,
                contentStyle: styles.np_container,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_container_content}>
                <View style={styles.np_trans_content_box}>
                    <View style={styles.np_anim_box}>
                        <AnimatedLottie
                            {...{
                                source:
                                    TransactionDetails?.txnStatus === 'SUCCESS'
                                        ? require('../../../../assets/animation/trans_success.json')
                                        : require('../../../../assets/animation/trans-failed.json'),
                            }}
                        />
                    </View>
                    <Text style={styles.np_status_text}>
                        Transaction successful!
                    </Text>
                    <View style={styles.np_wallet_box}>
                        <View style={styles.np_amount_box_wrapper}>
                            <View style={styles.np_amount_box}>
                                <RupeeIcon
                                    {...IconProps(18)}
                                    fill={colors.np_primary}
                                />
                                <Text style={styles.np_amount_text}>
                                    {TransactionDetails?.amount}
                                </Text>
                            </View>
                            {TransactionDetails?.txnType === 'CREDIT' && (
                                <Text style={styles.np_added_text}>Added</Text>
                            )}
                        </View>
                        <Text style={styles.np_wallet_text}>
                            {TransactionDetails?.txnStatus === 'SUCCESS'
                                ? `Your wallet has been ${
                                      TransactionDetails?.txnType === 'DEBIT'
                                          ? 'debited'
                                          : 'added'
                                  } \nsuccessfully.`
                                : `We could not add money to your wallet.\nPlease try again.`}
                        </Text>
                    </View>
                </View>
                <View style={styles.np_details_box}>
                    <View style={styles.np_details_header}>
                        <View style={styles.np_icon_box}>
                            <DetailsIcon
                                {...IconProps(18)}
                                fill={colors.np_primary}
                            />
                        </View>
                        <Text style={styles.np_details_header_text}>
                            Transaction Details
                        </Text>
                    </View>
                    <View style={styles.np_details_body}>
                        {transactionDetailsArray.map((item, index) => {
                            // Hide the "Remarks" row if the remarks value is empty
                            if (
                                item.label === 'Remarks' &&
                                !TransactionDetails?.remarks
                            ) {
                                return null;
                            }
                            // Render the row for other items
                            return (
                                <View
                                    key={item.label}
                                    style={[
                                        styles.np_row,
                                        index ===
                                            transactionDetailsArray.length -
                                                1 && {
                                            borderBottomWidth: 0,
                                        },
                                    ]}
                                >
                                    <Text style={styles.np_label}>
                                        {item.label}
                                    </Text>
                                    <View style={styles.np_value_container}>
                                        <Text
                                            selectable={item.isCopy === true}
                                            style={[
                                                styles.np_value,
                                                item.textColor && {
                                                    color: item.textColor,
                                                },
                                            ]}
                                        >
                                            {item.value}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>
                </View>
            </View>
        </ContentLayout>
    );
};

export default TransactionDetailsScreen;
