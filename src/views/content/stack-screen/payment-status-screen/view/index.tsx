/** React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { AccountInfoRowProps } from '../model/paymentStatus.model';
import usePaymentStatusViewmodel from '../viewmodel/usePaymentStatusViewmodel';

/**Components */
import ContentLayout from '@layout/content-layout/ContentLayout';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import Button from '@comp/button/Button';

/**Icons */ 
import InfoIcon from '@svgs/info.svg';
import ShareIcon from '@svgs/share.svg';
import DownloadIcon from '@svgs/download.svg';
import RupeeCheck from '@svgs/rupee.svg';
import CopyIcon from '@svgs/copy-outline.svg';
import ShieldCheckIcon from '@svgs/shield-check.svg';

/**Styles */
import { PaymentStatusScreenStyles as styles } from './styles';
import { colors, IconProps, ms } from '../../../../../theme';
import InfoBanner from '@comp/info-banner/InfoBanner';
import PaymentSuccessSkeleton from './payment-status-skeleton/PaymentStatusSkeleton';
import { useToast } from '@context/toast-context/ToastContext';

/**Main Export */
const PaymentStatusScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        accountDetails,
        status,
        GoBack,
        statusLoading,
        type,
    } = usePaymentStatusViewmodel();
    const { showToast } = useToast();

    return (
        <>
            <ContentLayout
                {...{
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    contentStyle: styles.np_container,
                    hideHeader: true,
                }}
            >
                {statusLoading ? (
                    <PaymentSuccessSkeleton />
                ) : (
                    <View style={styles.np_container_wrapper}>
                        <View style={styles.np_anim_box}>
                            <AnimatedLottie
                                source={
                                    status === 'SUCCESS'
                                        ? require('../../../../../assets/animation/trans_success.json')
                                        : status === 'INITIATED' ||
                                          status === 'PENDING'
                                        ? require('../../../../../assets/animation/trans_pending.json')
                                        : require('../../../../../assets/animation/trans-failed.json')
                                }
                            />
                        </View>
                        <View style={styles.np_text_box}>
                            <Text style={styles.np_header_text}>
                                {status === 'SUCCESS'
                                    ? 'Transaction Successful!'
                                    : status === 'INITIATED' ||
                                      status === 'PENDING'
                                    ? 'Transaction Pending'
                                    : 'Transaction Failed'}
                            </Text>
                            <Text style={styles.np_text}>
                                {status === 'SUCCESS'
                                    ? `Your payment has beed processed${'\n'}successfully`
                                    : status === 'INITIATED' ||
                                      status === 'PENDING'
                                    ? `Payment initiated! Please wait while we${'\n'}process your transaction`
                                    : `Your payment could not be processed.${'\n'}Please try again.`}
                            </Text>
                        </View>
                        <View style={styles.np_transaction_box}>
                            {accountDetails.map((item, index) => (
                                <AccountInfoRow
                                    key={item.label}
                                    {...{
                                        item,
                                        showDivider:
                                            index !== accountDetails.length - 1,
                                    }}
                                />
                            ))}
                        </View>
                        {(status === 'SUCCESS' || status === 'FAILED') && (
                            <View style={styles.np_info_wrapper_box}>
                                <InfoBanner
                                    {...{
                                        isDesignParttenOne: true,
                                        title:
                                            status === 'SUCCESS'
                                                ? 'Your payment is safe and secure'
                                                : 'Any deducted amount will be refunded within 3–7 business days.',
                                        bannerColor:
                                            status === 'SUCCESS'
                                                ? colors.np_green
                                                : colors.np_error,
                                        Icon:
                                            status === 'SUCCESS'
                                                ? ShieldCheckIcon
                                                : InfoIcon,
                                        iconSize: 25,
                                    }}
                                />
                            </View>
                        )}
                        <View style={styles.np_action_button_box}>
                            <TouchableOpacity
                                style={[styles.np_action_button]}
                                onPress={() =>
                                    showToast('info', 'Work in progress')
                                }
                            >
                                <View style={styles.np_action_icon_box}>
                                    <DownloadIcon
                                        {...IconProps(22)}
                                        fill={colors.np_primary}
                                    />
                                </View>
                                <Text style={styles.np_action_button_text}>
                                    Download Invoice
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.np_action_button}
                                onPress={() =>
                                    showToast('info', 'Work in progress')
                                }
                            >
                                <View style={styles.np_action_icon_box}>
                                    <ShareIcon
                                        {...IconProps(18)}
                                        fill={colors.np_primary}
                                    />
                                </View>
                                <Text style={styles.np_action_button_text}>
                                    Share Invoice
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </ContentLayout>
            {!statusLoading && (
                <View style={styles.np_button_box}>
                    <Button
                        {...{
                            title:
                                type === 'VIEW_TRANSACTION'
                                    ? 'Go Back'
                                    : 'Done',
                            onPress: GoBack,
                            topMargin: 0,
                        }}
                    />
                </View>
            )}
        </>
    );
};

export default PaymentStatusScreen;

const AccountInfoRow: React.FC<AccountInfoRowProps> = ({
    item,
    showDivider,
}) => {
    return (
        <View>
            <View style={styles.np_account_header}>
                <Text style={styles.np_status_lable}>{item.label}</Text>
                <View style={styles.np_status_box}>
                    <View style={styles.np_status_value_box}>
                        {item.label === 'Amount' && (
                            <RupeeCheck
                                {...IconProps(11.5)}
                                fill={
                                    item.status === 'SUCCESS'
                                        ? colors.np_green
                                        : item.status === 'INITIATED' ||
                                          item.status === 'PENDING'
                                        ? colors.np_orange
                                        : item.status === 'FAILED'
                                        ? colors.np_error
                                        : colors.np_text
                                }
                            />
                        )}
                        <Text
                            style={[
                                styles.np_status_value,
                                {
                                    color:
                                        item.status === 'SUCCESS'
                                            ? colors.np_green
                                            : item.status === 'PENDING' ||
                                              item.status === 'INITIATED'
                                            ? colors.np_orange
                                            : item.status === 'FAILED'
                                            ? colors.np_error
                                            : colors.np_text,
                                    fontSize:
                                        item.label === 'Amount'
                                            ? ms(15)
                                            : ms(13),
                                    marginTop:
                                        item.label === 'Amount'
                                            ? ms(-2)
                                            : ms(0),
                                },
                            ]}
                        >
                            {item.value}
                        </Text>
                    </View>
                    {item.isCopy && item.handleCopy && (
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => item.handleCopy?.(item.value)}
                        >
                            <CopyIcon
                                {...IconProps(16)}
                                fill={colors.np_text}
                            />
                        </TouchableOpacity>
                    )}
                </View>
            </View>
            {showDivider && <View style={styles.np_devider} />}
        </View>
    );
};
