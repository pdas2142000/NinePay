/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Libraries */
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Components */
import { ContentLayout } from '@layout';
import ActionListCard from '@comp/action-list-card';
import AppFooter from '@comp/app-footer';
import ImageBox from '@comp/image-box';
import SectionHeader from '@comp/section-header';
import Button from '@comp/button';

/**Icons */
import CheckCircleIcon from '@svgs/check-circle.svg';
import InfoIcon from '@svgs/info.svg';

/**Context */
import { useToast } from '@store/toast/toast.selector';

/**Styles */
import { colors, IconProps } from '@theme';
import { BbpsBillDetailsScreenStyles as styles } from './styles';

/**Local Imports */
import useBbpsBillDetailsViewModel from '../viewmodel/useBbpsBillDetailsViewModel';

const BbpsBillDetailsScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
    const { showToast } = useToast();
    const {
        scrollY,
        onScroll,
        scrollRef,
        billFetchResponse,
        billerTimeoutMinutes,
        billerName,
        billerIcon,
        bill,
        billDetails,
        formattedAmount,
        countdown,
        isBillExpired,
    } = useBbpsBillDetailsViewModel();

    const inputParams = billFetchResponse.inputParams?.input ?? [];
    const additionalInfo = billFetchResponse.additionalInfo?.info ?? [];

    const renderRows = (rows: Array<{ label: string; value: string }>) => (
        <View style={styles.np_rows}>
            {rows.map((item, index) => (
                <View
                    key={`${item.label}-${index}`}
                    style={[
                        styles.np_detail_row,
                        index === rows.length - 1 && styles.np_last_row,
                    ]}
                >
                    <Text style={styles.np_detail_label}>{item.label}</Text>
                    <Text style={styles.np_detail_value}>{item.value}</Text>
                </View>
            ))}
        </View>
    );

    return (
        <>
            <ContentLayout
                screenName="Bill Details"
                isScreenBack
                scrollY={scrollY}
                onScroll={onScroll}
                scrollRef={scrollRef}
                contentStyle={styles.np_container}
                headerChildren={
                    <View style={styles.np_bharat_connect_logo}>
                        <ImageBox
                            source={require('@images/bharat-connect/BC_primary.png')}
                            resizeMode="contain"
                        />
                    </View>
                }
            >
                <View style={styles.np_content}>
                    <ActionListCard
                        title={billerName}
                        titleProps={{ numberOfLines: 2 }}
                        subtitleContent={
                            <View style={styles.np_status_row}>
                                <CheckCircleIcon
                                    {...IconProps(12)}
                                    fill={colors.np_green}
                                />
                                <Text style={styles.np_status_text}>
                                    Bill fetched successfully
                                </Text>
                            </View>
                        }
                        leading={
                            <View style={styles.np_biller_icon}>
                                <ImageBox
                                    source={billerIcon ?? undefined}
                                    fallbackSource={require('@images/bill.png')}
                                    resizeMode="contain"
                                />
                            </View>
                        }
                        style={styles.np_biller_card}
                    />
                    <LinearGradient
                        colors={['#070D5B', '#252C7B', '#5558E8']}
                        locations={[0, 0.58, 1]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.np_amount_banner}
                    >
                        <View style={styles.np_decor_circle_one} />
                        <View style={styles.np_decor_circle_two} />
                        <View style={styles.np_decor_pill_one} />
                        <View style={styles.np_decor_pill_two} />
                        <View style={styles.np_decor_glow} />
                        <LinearGradient
                            colors={[
                                'rgba(255,255,255,0)',
                                'rgba(255,255,255,0.10)',
                                'rgba(255,255,255,0)',
                            ]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.np_banner_shine}
                        />
                        <View style={styles.np_amount_content}>
                            <View style={styles.np_amount_top_row}>
                                <View style={styles.np_amount_copy}>
                                    <Text style={styles.np_amount_label}>
                                        Total bill amount
                                    </Text>
                                    <Text style={styles.np_amount}>
                                        {formattedAmount}
                                    </Text>
                                </View>
                                <View style={styles.np_ready_badge}>
                                    <View style={styles.np_ready_dot} />
                                    <Text style={styles.np_ready_text}>
                                        Ready to pay
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.np_banner_divider} />
                            <View style={styles.np_amount_bottom_row}>
                                {bill?.customerName ? (
                                    <View style={styles.np_customer_copy}>
                                        <Text style={styles.np_customer_label}>
                                            Customer name
                                        </Text>
                                        <Text
                                            style={styles.np_customer_name}
                                            numberOfLines={1}
                                        >
                                            {bill.customerName}
                                        </Text>
                                    </View>
                                ) : (
                                    <View style={styles.np_customer_copy} />
                                )}
                                {billerTimeoutMinutes > 0 ? (
                                    <View style={styles.np_timeout_badge}>
                                        <Text style={styles.np_timeout_label}>
                                            {isBillExpired
                                                ? 'BILL STATUS'
                                                : 'EXPIRES IN'}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.np_timeout_text,
                                                isBillExpired &&
                                                    styles.np_timeout_expired,
                                            ]}
                                        >
                                            {isBillExpired
                                                ? 'Expired'
                                                : countdown}
                                        </Text>
                                    </View>
                                ) : null}
                            </View>
                        </View>
                    </LinearGradient>
                    {billDetails.length > 0 ? (
                        <View style={styles.np_section_card}>
                            <SectionHeader
                                title="Bill Information"
                                subtitle="Review the fetched bill details"
                                style={styles.np_section_header}
                            />
                            {renderRows(billDetails)}
                        </View>
                    ) : null}
                    {inputParams.length > 0 ? (
                        <View style={styles.np_section_card}>
                            <SectionHeader
                                title="Customer Information"
                                subtitle="Details used to fetch this bill"
                                style={styles.np_section_header}
                            />
                            {renderRows(
                                inputParams.map((item) => ({
                                    label: item.paramName,
                                    value: item.paramValue,
                                })),
                            )}
                        </View>
                    ) : null}
                    {additionalInfo.length > 0 ? (
                        <View style={styles.np_section_card}>
                            <SectionHeader
                                title="Additional Information"
                                subtitle="Information shared by the biller"
                                style={styles.np_section_header}
                            />
                            {renderRows(
                                additionalInfo.map((item) => ({
                                    label: item.infoName,
                                    value: item.infoValue,
                                })),
                            )}
                        </View>
                    ) : null}
                    <View style={styles.np_reference_box}>
                        <Text style={styles.np_reference_label}>
                            Request ID
                        </Text>
                        <Text style={styles.np_reference_value} selectable>
                            {billFetchResponse.requestId}
                        </Text>
                    </View>
                    <AppFooter />
                </View>
            </ContentLayout>
            <View
                style={[
                    styles.np_footer_button,
                    { paddingBottom: Math.max(insets.bottom, 15) },
                ]}
            >
                <View style={styles.np_footer_info}>
                    <View style={styles.np_footer_info_icon}>
                        <InfoIcon {...IconProps(13)} fill={colors.np_primary} />
                    </View>
                    <Text style={styles.np_footer_info_text}>
                        Verify the bill details before continuing. The fetched
                        bill is valid until the timer expires.
                    </Text>
                </View>
                <Button
                    title={
                        isBillExpired
                            ? 'Bill Expired'
                            : `Proceed to Pay ${formattedAmount}`
                    }
                    onPress={() =>
                        showToast('info', 'Payment flow is coming next.')
                    }
                    disabled={isBillExpired}
                    topMargin={0}
                />
            </View>
        </>
    );
};

export default BbpsBillDetailsScreen;
