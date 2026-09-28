/**React Imports */
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';

/**Library */
import ViewShot from 'react-native-view-shot';

/**Local Import */
import { AccountInfoRowProps } from '../model/paymentStatus.model';
import usePaymentStatusViewModel from '../viewmodel/usePaymentStatusViewModel';
import PaymentSuccessSkeleton from './payment-status-skeleton/PaymentStatusSkeleton';

/**Components */
import { ContentLayout } from '@layout';
import AnimatedLottie from '@comp/animated-lottie';
import Button from '@comp/button';
import InfoBanner from '@comp/info-banner';
import ReceiptActions from '@comp/receipt-actions';
import ActionListCard from '@comp/action-list-card';
import SectionHeader from '@comp/section-header';

/**Icons */
import InfoIcon from '@svgs/info.svg';
import RupeeCheck from '@svgs/rupee.svg';
import CopyIcon from '@svgs/copy-outline.svg';
import ShieldCheckIcon from '@svgs/shield-check.svg';
import EmailIcon from '@svgs/register/email.svg';
import CallIcon from '@svgs/register/phone-call.svg';
import LogoImage from '@images/logo.svg';

/**Styles */
import { PaymentStatusScreenStyles as styles } from './styles';
import { colors, IconProps, ms } from '@theme';
import ImageBox from '@comp/image-box';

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
        insets,
        isBbpsPayment,
        bbpsRequestId,
        handleCopy,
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
                                <Text
                                    style={styles.np_header_text}
                                    numberOfLines={1}
                                    adjustsFontSizeToFit
                                    minimumFontScale={0.75}
                                >
                                    {status === 'SUCCESS'
                                        ? 'Transaction Successful!'
                                        : status === 'INITIATED' ||
                                          status === 'PENDING'
                                        ? 'Transaction Pending'
                                        : 'Transaction Failed'}
                                </Text>
                                <Text style={styles.np_text}>
                                    {status === 'SUCCESS'
                                        ? 'Your payment has been processed successfully.'
                                        : status === 'INITIATED' ||
                                          status === 'PENDING'
                                        ? 'Payment initiated. Please wait while we process your transaction.'
                                        : 'Your payment could not be processed. Please try again.'}
                                </Text>
                            </View>
                            {isBbpsPayment ? (
                                <View style={styles.np_bbps_assured_image_box}>
                                    <ImageBox
                                        source={require('@images/bbps_assured.png')}
                                        resizeMode="contain"
                                    />
                                </View>
                            ) : null}
                            <View style={styles.np_transaction_box}>
                                <SectionHeader
                                    title="Transaction Summary"
                                    style={styles.np_details_heading}
                                >
                                    <View style={styles.np_summary_logo}>
                                        <LogoImage width="100%" height="100%" />
                                    </View>
                                </SectionHeader>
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
                            {bbpsRequestId ? (
                                <View style={styles.np_request_id_box}>
                                    <View style={styles.np_request_id_content}>
                                        <Text
                                            style={styles.np_request_id_label}
                                        >
                                            Request ID
                                        </Text>
                                        <Text
                                            style={styles.np_request_id_value}
                                            selectable
                                        >
                                            {bbpsRequestId}
                                        </Text>
                                    </View>
                                    <TouchableOpacity
                                        style={styles.np_copy_button}
                                        activeOpacity={0.8}
                                        onPress={() =>
                                            handleCopy(bbpsRequestId)
                                        }
                                        accessibilityRole="button"
                                        accessibilityLabel="Copy request ID"
                                    >
                                        <CopyIcon
                                            {...IconProps(16)}
                                            fill={colors.np_text}
                                        />
                                    </TouchableOpacity>
                                </View>
                            ) : null}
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
                                                    : 'Any deducted amount will be refunded within 3 business days.',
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
                                    {/* <InfoBanner
                                        {...{
                                            isDesignParttenTwo: true,
                                            title: 'Check your wallet transactions with all credits and debits.',
                                            bannerColor: colors.np_primary,
                                            Icon: WalletIcon,
                                            iconSize: 20,
                                            onClickBanner: () => {
                                                navigate(
                                                    'WalletTransactionsScreen',
                                                );
                                            },
                                        }}
                                    /> */}
                                </View>
                            )}
                            <SectionHeader
                                title="Need Help?"
                                subtitle="We're here to help"
                                style={styles.np_help_heading}
                            />
                            <View style={styles.np_contact_box}>
                                <ActionListCard
                                    title="Email Us"
                                    subtitle="support@ninepay.in"
                                    onPress={() =>
                                        Linking.openURL(
                                            'mailto:support@ninepay.in',
                                        )
                                    }
                                    accessibilityLabel="Email NinePay support"
                                    leading={
                                        <EmailIcon
                                            {...IconProps(17)}
                                            fill={colors.np_primary}
                                        />
                                    }
                                    showChevron
                                />
                                <ActionListCard
                                    title="Phone Call"
                                    subtitle="+91-7044846816"
                                    onPress={() =>
                                        Linking.openURL('tel:+917044846816')
                                    }
                                    accessibilityLabel="Call NinePay support"
                                    leading={
                                        <CallIcon
                                            {...IconProps(17)}
                                            fill={colors.np_primary}
                                        />
                                    }
                                    showChevron
                                />
                            </View>
                        </View>
                    </View>
                )}
            </ContentLayout>
            {!statusLoading && (
                <View style={styles.np_button_box}>
                    <Button
                        {...{
                            title: isBbpsPayment
                                ? 'Go Back to Home'
                                : type === 'VIEW_TRANSACTION'
                                ? 'Go Back'
                                : 'Done',
                            onPress: GoBack,
                            topMargin: 0,
                        }}
                    />
                </View>
            )}
            <View
                pointerEvents="none"
                style={[styles.np_status_bar_scrim, { height: insets.top }]}
            />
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
                                            : item.label === 'Transaction ID'
                                            ? ms(12)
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
                            style={styles.np_copy_button}
                            activeOpacity={0.8}
                            onPress={() => item.handleCopy?.(item.value)}
                            accessibilityRole="button"
                            accessibilityLabel={`Copy ${item.label.toLowerCase()}`}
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
