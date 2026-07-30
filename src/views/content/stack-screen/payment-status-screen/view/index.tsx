/** React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { AccountInfoRowProps } from '../model/paymentStatus.model';
import usePaymentStatusViewmodel from '../viewmodel/usePaymentStatusViewmodel';

/**Components */
import ContentLayout from '@layout/content-layout/ContentLayout';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import ImageBox from '@comp/image-box/ImageBox';
import Button from '@comp/button/Button';

/**Icons */
import RupeeCheck from '@svgs/rupee.svg';
import CopyIcon from '@svgs/copy-outline.svg';
import ShieldCheckIcon from '@svgs/shield-check.svg';
import InfoIcon from '@svgs/info.svg';

/**Styles */
import { PaymentStatusScreenStyles as styles } from './styles';
import { colors, IconProps } from '../../../../../theme';

/**Main Export */
const PaymentStatusScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY, accountDetails } =
        usePaymentStatusViewmodel();

    const status = 'success';

    return (
        <ContentLayout
            {...{
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                hideHeader: true,
            }}
        >
            <View style={styles.np_container_wrapper}>
                <View style={styles.np_anim_box}>
                    <AnimatedLottie
                        {...{
                            source:
                                status === 'success'
                                    ? require('../../../../../assets/animation/trans_success.json')
                                    : require('../../../../../assets/animation/trans-failed.json'),
                        }}
                    />
                </View>
                <View style={styles.np_text_box}>
                    <Text style={styles.np_header_text}>
                        {status === 'success'
                            ? 'Payment Successful!'
                            : 'Payment Failed'}
                    </Text>
                    <Text style={styles.np_text}>
                        {status === 'success'
                            ? `Your payment has beed processed${'\n'}successfully`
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
                <View style={styles.np_info_wrapper_box}>
                    <View style={styles.np_info_box}>
                        <View style={styles.np_image_box}>
                            <ImageBox
                                {...{
                                    source: 'https://i.pinimg.com/736x/1e/b4/93/1eb49385575175ab7f541d7000273a1b.jpg',
                                    resizeMode: 'contain',
                                }}
                            />
                        </View>
                        <View style={styles.np_bank_details}>
                            <Text style={styles.np_bank_name}>HDFC Bank</Text>
                            <Text style={styles.np_account_type}>
                                1236547895
                            </Text>
                        </View>
                    </View>

                    <View
                        style={[
                            styles.np_info_box,
                            status === 'success'
                                ? styles.np_success
                                : styles.np_failed,
                        ]}
                    >
                        <View
                            style={[
                                styles.np_image_box,
                                status === 'success'
                                    ? styles.np_success_border
                                    : styles.np_failed_border,
                            ]}
                        >
                            {status === 'success' ? (
                                <ShieldCheckIcon
                                    {...IconProps(25)}
                                    fill={colors.np_green}
                                />
                            ) : (
                                <InfoIcon
                                    {...IconProps(25)}
                                    fill={colors.np_error}
                                />
                            )}
                        </View>
                        {status === 'success' ? (
                            <Text style={styles.np_status_text}>
                                Your payment is safe and secure
                            </Text>
                        ) : (
                            <Text style={styles.np_status_text}>
                                No amount has been deducted from your account
                            </Text>
                        )}
                    </View>
                </View>
            </View>
            <Button
                {...{
                    title: 'Go to Home',
                    onPress: () => {},
                }}
            />
        </ContentLayout>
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
                                {...IconProps(11)}
                                fill={
                                    item.status === 'success'
                                        ? colors.np_green
                                        : colors.np_error
                                }
                            />
                        )}

                        <Text
                            style={[
                                styles.np_status_value,
                                {
                                    color:
                                        item.status === 'success'
                                            ? colors.np_green
                                            : item.status === 'failed'
                                            ? colors.np_error
                                            : colors.np_text,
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
