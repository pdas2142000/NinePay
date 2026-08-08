/**React Imports */
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { formatDate, formatWithCommas } from '../../../../../utils';
import { AccountInfoRowProps } from '../model/transactionHistory.model';
import useTransactionHistoryViewModel from '../viewmodel/useTransactionHistoryViewModel';

/**Components */
import ImageBox from '@comp/image-box/ImageBox';
import ContentLayout from '@layout/content-layout/ContentLayout';

/**Styles */
import { colors, IconProps, ms } from '../../../../../theme';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import { TransactionHistoryScreenStyles as styles } from './styles';

/**Icon */
import RupeeIcon from '@svgs/rupee.svg';
import ShareIcon from '@svgs/share.svg';
import WalletIcon from '@svgs/wallet.svg';
import DownloadIcon from '@svgs/download.svg';
import EmailIcon from '@svgs/register/email.svg';
import CallIcon from '@svgs/register/phone-call.svg';
import ViewShot from 'react-native-view-shot';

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

    return (
        <ContentLayout
            {...{
                screenName: 'Details',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_detail_wrapper}>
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
                    <View style={styles.np_status_box}>
                        <View style={styles.np_image_box}>
                            <ImageBox
                                {...{
                                    source: require('@images/success.png'),
                                    resizeMode: 'cover',
                                }}
                            />
                        </View>
                        <View style={styles.np_status_info_box}>
                            <Text style={styles.np_status_text}>
                                Transaction Successful
                            </Text>
                            <View style={styles.np_amount_box}>
                                <RupeeIcon
                                    {...IconProps(20)}
                                    fill={colors.np_text}
                                />
                                <Text style={styles.np_amount_text}>
                                    {formatWithCommas(
                                        transactionInfo?.amount,
                                    ) ?? 0}
                                </Text>
                            </View>
                            <View style={styles.np_date_box}>
                                <Text style={styles.np_date_text}>
                                    {formatDate(
                                        transactionInfo?.date,
                                        'Do MMM YYYY, HH:mm A',
                                    )}
                                </Text>
                            </View>
                            <View style={styles.np_devider} />
                            <View style={styles.np_wallet_updated_money_box}>
                                <View style={styles.np_icon_box}>
                                    <WalletIcon
                                        {...IconProps(20)}
                                        fill={colors.np_green}
                                    />
                                </View>
                                <View style={styles.np_info_text_box}>
                                    <Text style={styles.np_info_title_text}>
                                        Updated balance
                                    </Text>

                                    <View style={styles.np_info_sub_box}>
                                        <RupeeIcon
                                            {...IconProps(15)}
                                            fill={colors.np_green}
                                        />

                                        <Text style={styles.np_info_sub_text}>
                                            {isCapturing
                                                ? '******'
                                                : formatWithCommas(
                                                      transactionInfo?.updatedBalance,
                                                  )}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                        {!isCapturing && (
                            <View style={styles.np_overlay}>
                                <AnimatedLottie
                                    source={require('../../../../../assets/animation/celebration.json')}
                                />
                            </View>
                        )}
                    </View>
                    <View style={styles.np_status_box}>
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
                </ViewShot>
                <View style={styles.np_action_button_box}>
                    <TouchableOpacity
                        style={[styles.np_action_button]}
                        onPress={handleDownload}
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
                        onPress={handleShare}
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
                <View style={{ paddingHorizontal: ms(16) }}>
                    <View style={[styles.np_status_box]}>
                        <View style={styles.np_help_box}>
                            <Text style={styles.np_help_text}>Need Help?</Text>
                            <Text style={styles.np_help_sub_text}>
                                We're here to help
                            </Text>
                        </View>
                        <View style={styles.np_contact_box}>
                            <TouchableOpacity
                                style={styles.np_contact_button}
                                onPress={() =>
                                    Linking.openURL('mailto:support@ninepay.in')
                                }
                            >
                                <View style={styles.np_contact_icon_box}>
                                    <EmailIcon
                                        {...IconProps(14)}
                                        fill={colors.np_primary}
                                    />
                                </View>
                                <View>
                                    <Text style={styles.np_contact_button_text}>
                                        Email Us
                                    </Text>
                                    <Text
                                        style={styles.np_contact_button_subtext}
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
                                <View style={styles.np_contact_icon_box}>
                                    <CallIcon
                                        {...IconProps(14)}
                                        fill={colors.np_primary}
                                    />
                                </View>
                                <View>
                                    <Text style={styles.np_contact_button_text}>
                                        Phone Call
                                    </Text>
                                    <Text
                                        style={styles.np_contact_button_subtext}
                                    >
                                        +91-7044846816
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </ContentLayout>
    );
};

export default TransactionHistoryScreen;

const AccountInfoRow: React.FC<AccountInfoRowProps> = ({
    item,
    showDivider,
}) => {
    const isRemarks = item.label === 'Remarks:';
    return (
        <View>
            <View
                style={[
                    styles.np_account_header,
                    isRemarks && styles.np_remarks_container,
                ]}
            >
                <Text style={styles.np_status_lable}>{item.label}</Text>
                <Text
                    style={[
                        styles.np_status_value,
                        isRemarks && styles.np_remarks_value,
                    ]}
                >
                    {item.value}
                </Text>
            </View>
            {showDivider && <View style={styles.np_devider} />}
        </View>
    );
};
