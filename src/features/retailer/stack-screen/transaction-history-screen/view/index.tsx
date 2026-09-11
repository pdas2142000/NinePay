/**React Imports */
import React from 'react';
import { Linking, Text, View } from 'react-native';

/**Library */
import ViewShot from 'react-native-view-shot';

/**Local Import */
import { formatDate, formatWithCommas } from '@utils';
import { AccountInfoRowProps } from '../model/transactionHistory.model';
import useTransactionHistoryViewModel from '../viewmodel/useTransactionHistoryViewModel';

/**Components */
import ActionListCard from '@comp/action-list-card';
import AnimatedLottie from '@comp/animated-lottie';
import ReceiptActions from '@comp/receipt-actions';
import SectionHeader from '@comp/section-header';
import { ContentLayout } from '@layout';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import EmailIcon from '@svgs/register/email.svg';
import CallIcon from '@svgs/register/phone-call.svg';
import LogoImage from '@images/logo.svg';
import SuccessImage from '@images/success.svg';

/**Styles */
import { TransactionHistoryScreenStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

const TransactionHistoryScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        accountDetails,
        transactionInfo,
        handleShare,
        viewShotRef,
        isCapturing,
        handleDownload,
    } = useTransactionHistoryViewModel();
    const isCredit = transactionInfo?.transactionType === 'CREDIT';
    const transactionColor = isCredit ? colors.np_green : colors.np_error;

    return (
        <ContentLayout
            screenName="Transaction Details"
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            isScreenBack
            contentStyle={styles.np_content}
        >
            <View style={styles.np_detail_wrapper}>
                <ViewShot
                    ref={viewShotRef}
                    style={styles.np_receipt}
                    options={{
                        format: 'png',
                        quality: 1,
                        result: 'tmpfile',
                        snapshotContentContainer: true,
                    }}
                >
                    <View style={styles.np_status_card}>
                        <View style={styles.np_image_box}>
                            <SuccessImage width="100%" height="100%" />
                        </View>

                        <View
                            style={[
                                styles.np_type_badge,
                                { backgroundColor: transactionColor + '0D' },
                            ]}
                        >
                            <View
                                style={[
                                    styles.np_type_dot,
                                    { backgroundColor: transactionColor },
                                ]}
                            />
                            <Text
                                style={[
                                    styles.np_type_text,
                                    { color: transactionColor },
                                ]}
                            >
                                {isCredit
                                    ? 'AMOUNT CREDITED'
                                    : 'AMOUNT DEBITED'}
                            </Text>
                        </View>

                        <Text style={styles.np_status_text}>
                            Transaction Successful
                        </Text>
                        <Text style={styles.np_status_subtext}>
                            Your wallet transaction has been completed
                            successfully.
                        </Text>
                        <View style={styles.np_amount_box}>
                            <RupeeIcon
                                {...IconProps(19)}
                                fill={transactionColor}
                            />
                            <Text
                                style={[
                                    styles.np_amount_text,
                                    { color: transactionColor },
                                ]}
                            >
                                {formatWithCommas(transactionInfo?.amount ?? 0)}
                            </Text>
                        </View>
                        <View style={styles.np_date_box}>
                            <Text style={styles.np_date_text}>
                                {formatDate(
                                    transactionInfo?.date,
                                    'Do MMM YYYY, h:mm A',
                                )}
                            </Text>
                        </View>

                        {!isCapturing && (
                            <View style={styles.np_balance_row}>
                                <Text style={styles.np_balance_label}>
                                    Closing Balance
                                </Text>
                                <Text style={styles.np_balance_value}>
                                    {`₹${formatWithCommas(
                                        transactionInfo.updatedBalance,
                                    )}`}
                                </Text>
                            </View>
                        )}

                        {!isCapturing && (
                            <View
                                pointerEvents="none"
                                style={styles.np_overlay}
                            >
                                <AnimatedLottie
                                    source={require('../../../../../assets/animations/celebration.json')}
                                />
                            </View>
                        )}
                    </View>

                    <View style={styles.np_details_card}>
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
                                item={item}
                                showDivider={
                                    index !== accountDetails.length - 1
                                }
                            />
                        ))}
                    </View>
                </ViewShot>

                <ReceiptActions
                    onDownload={handleDownload}
                    onShare={handleShare}
                    disabled={isCapturing}
                />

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
                            Linking.openURL('mailto:support@ninepay.in')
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
                        onPress={() => Linking.openURL('tel:+917044846816')}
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
        </ContentLayout>
    );
};

const AccountInfoRow: React.FC<AccountInfoRowProps> = ({
    item,
    showDivider,
}) => {
    const isRemarks = ['Remarks:', 'Charge Details'].includes(item.label);

    return (
        <View>
            <View
                style={[
                    styles.np_account_header,
                    isRemarks && styles.np_remarks_container,
                ]}
            >
                <Text style={[styles.np_status_label]}>{item.label}</Text>
                <Text
                    style={[
                        styles.np_status_value,
                        isRemarks && styles.np_remarks_value,
                    ]}
                >
                    {item.value}
                </Text>
            </View>
            {showDivider && <View style={styles.np_divider} />}
        </View>
    );
};

export default TransactionHistoryScreen;
