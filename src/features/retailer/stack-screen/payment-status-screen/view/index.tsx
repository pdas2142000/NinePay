/** React Imports */
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { AccountInfoRowProps } from '../model/paymentStatus.model';
import usePaymentStatusViewModel from '../viewmodel/usePaymentStatusViewModel';

/**Components */
import { ContentLayout } from '@layout';
import AnimatedLottie from '@comp/animated-lottie';
import Button from '@comp/button';

/**Icons */
import InfoIcon from '@svgs/info.svg';
import RupeeCheck from '@svgs/rupee.svg';
import CopyIcon from '@svgs/copy-outline.svg';
import ShieldCheckIcon from '@svgs/shield-check.svg';
import EmailIcon from '@svgs/register/email.svg';
import CallIcon from '@svgs/register/phone-call.svg';
import WalletIcon from '@svgs/wallet.svg';

/**Styles */
import { PaymentStatusScreenStyles as styles } from './styles';
import { colors, IconProps, ms } from '@theme';
import InfoBanner from '@comp/info-banner';
import PaymentSuccessSkeleton from './payment-status-skeleton/PaymentStatusSkeleton';
import { navigate } from '@navigation/navigationService';
import ViewShot from 'react-native-view-shot';
import ReceiptActions from '@comp/receipt-actions';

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
        handleShare,
        viewShotRef,
        isCapturing,
        handleDownload,
    } = usePaymentStatusViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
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
                                        ? require('../../../../../assets/animations/transaction-success.json')
                                        : status === 'INITIATED' ||
                                          status === 'PENDING'
                                        ? require('../../../../../assets/animations/transaction-pending.json')
                                        : require('../../../../../assets/animations/transaction-failed.json')
                                }
                            />
                        </View>
                        <ViewShot
                            ref={viewShotRef}
                            style={styles.np_container}
                            options={{
                                format: 'png',
                                quality: 1,
                                result: 'tmpfile',
                                snapshotContentContainer: true,
                            }}
                        >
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
                                                index !==
                                                accountDetails.length - 1,
                                        }}
                                    />
                                ))}
                            </View>
                        </ViewShot>
                        <View style={styles.np_action_box}>
                            <ReceiptActions
                                {...{
                                    onDownload: handleDownload,
                                    onShare: handleShare,
                                    disabled: isCapturing,
                                }}
                            />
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
                                    <InfoBanner
                                        {...{
                                            isDesignParttenTwo: true,
                                            title: 'Check your wallet transactions with all credits and debits.',
                                            bannerColor: colors.np_primary,
                                            Icon: WalletIcon,
                                            iconSize: 20,
                                            onClickBanner: () => {
                                                navigate('WalletHistoryScreen');
                                            },
                                        }}
                                    />
                                </View>
                            )}
                            <View style={[styles.np_help_status_box]}>
                                <View style={styles.np_help_box}>
                                    <Text style={styles.np_help_text}>
                                        Need Help?
                                    </Text>
                                    <Text style={styles.np_help_sub_text}>
                                        We're here to help
                                    </Text>
                                </View>
                                <View style={styles.np_contact_box}>
                                    <TouchableOpacity
                                        style={styles.np_contact_button}
                                        onPress={() =>
                                            Linking.openURL(
                                                'mailto:support@ninepay.in',
                                            )
                                        }
                                    >
                                        <View
                                            style={styles.np_contact_icon_box}
                                        >
                                            <EmailIcon
                                                {...IconProps(14)}
                                                fill={colors.np_primary}
                                            />
                                        </View>
                                        <View>
                                            <Text
                                                style={
                                                    styles.np_contact_button_text
                                                }
                                            >
                                                Email Us
                                            </Text>
                                            <Text
                                                style={
                                                    styles.np_contact_button_subtext
                                                }
                                            >
                                                support@ninepay
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                    <View style={styles.np_line} />
                                    <TouchableOpacity
                                        style={styles.np_contact_button}
                                        onPress={() =>
                                            Linking.openURL('tel:+917044846816')
                                        }
                                    >
                                        <View
                                            style={styles.np_contact_icon_box}
                                        >
                                            <CallIcon
                                                {...IconProps(14)}
                                                fill={colors.np_primary}
                                            />
                                        </View>
                                        <View>
                                            <Text
                                                style={
                                                    styles.np_contact_button_text
                                                }
                                            >
                                                Phone Call
                                            </Text>
                                            <Text
                                                style={
                                                    styles.np_contact_button_subtext
                                                }
                                            >
                                                +91-7044846816
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            </View>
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
                <Text style={styles.np_status_label}>{item.label}</Text>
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
