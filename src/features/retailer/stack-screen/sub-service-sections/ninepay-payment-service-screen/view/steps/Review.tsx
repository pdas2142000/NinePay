import EmployeeSummary from './EmployeeSummary';
import Button from '@comp/button';
import React from 'react';
import { Text, View } from 'react-native';
import SectionHeader from '@comp/section-header';
import useReviewViewModel from '../../viewmodel/useReviewViewModel';
import { NinepayPaymentServiceScreenStyles as styles } from '../styles';

const Review: React.FC = () => {
    const {
        employee,
        denominations,
        formattedTotalCount,
        formattedTotalAmount,
        formattedDepositAmount,
        onSendOtp,
        isSendingOtp,
    } = useReviewViewModel();
    if (!employee) return null;

    return (
        <View style={styles.np_employee_section}>
            <EmployeeSummary employee={employee} />

            <SectionHeader
                title="Denomination Details"
                subtitle="All notes and coins included in your collected amount"
            />
            <View style={styles.np_denomination_card}>
                <View style={styles.np_denomination_header_row}>
                    <Text
                        style={[
                            styles.np_col_header,
                            styles.np_review_deno_column,
                        ]}
                    >
                        Denomination
                    </Text>
                    <Text
                        style={[
                            styles.np_col_header,
                            styles.np_review_count_column,
                        ]}
                    >
                        Count
                    </Text>
                    <Text
                        style={[
                            styles.np_col_header,
                            styles.np_review_amount_column,
                        ]}
                    >
                        Amount
                    </Text>
                </View>
                {denominations.map(
                    ({
                        value,
                        label,
                        formattedCount,
                        formattedAmount,
                        Image,
                        isCoin,
                    }) => (
                        <View
                            key={value}
                            style={[
                                styles.np_denomination_row,
                                styles.np_review_row,
                            ]}
                        >
                            <View
                                style={[
                                    styles.np_review_deno_column,
                                    styles.np_denomination_info,
                                ]}
                            >
                                {Image ? (
                                    <View
                                        style={
                                            isCoin
                                                ? styles.np_coin_image_box
                                                : styles.np_note_image_box
                                        }
                                    >
                                        <Image width="100%" height="100%" />
                                    </View>
                                ) : null}
                                <Text
                                    style={[
                                        styles.np_denomination_value,
                                        styles.np_review_cell_text,
                                    ]}
                                >
                                    {label}
                                </Text>
                            </View>
                            <Text
                                style={[
                                    styles.np_amount_text,
                                    styles.np_review_count_column,
                                    styles.np_review_cell_text,
                                ]}
                            >
                                {formattedCount}
                            </Text>
                            <Text
                                style={[
                                    styles.np_amount_text,
                                    styles.np_review_amount_column,
                                    styles.np_review_cell_text,
                                ]}
                            >
                                {formattedAmount}
                            </Text>
                        </View>
                    ),
                )}
                <View
                    style={[
                        styles.np_denomination_footer,
                        styles.np_review_footer,
                    ]}
                >
                    <Text
                        style={[
                            styles.np_denomination_total_count,
                            styles.np_review_deno_column,
                        ]}
                    >
                        Total
                    </Text>
                    <Text
                        style={[
                            styles.np_denomination_total_amount,
                            styles.np_review_count_column,
                        ]}
                    >
                        {formattedTotalCount}
                    </Text>
                    <Text
                        style={[
                            styles.np_denomination_total_amount,
                            styles.np_review_amount_column,
                        ]}
                    >
                        {formattedTotalAmount}
                    </Text>
                </View>
            </View>

            <View style={[styles.np_match_card, styles.np_match_success]}>
                <View style={styles.np_match_row}>
                    <View style={styles.np_match_column}>
                        <Text style={styles.np_match_label}>
                            Collected amount
                        </Text>
                        <Text style={styles.np_match_value}>
                            {formattedDepositAmount}
                        </Text>
                    </View>
                    <View style={styles.np_match_column}>
                        <Text style={styles.np_match_label}>
                            Denomination total
                        </Text>
                        <Text style={styles.np_match_value}>
                            {formattedTotalAmount}
                        </Text>
                    </View>
                </View>
                <Text
                    style={[
                        styles.np_match_title,
                        styles.np_match_success_text,
                    ]}
                >
                    ✓ Amounts matched
                </Text>
                <Text style={styles.np_match_message}>
                    Please check the employee and denomination details before
                    verification.
                </Text>
            </View>
            <Button
                title="Send OTP"
                onPress={onSendOtp}
                loading={isSendingOtp}
                disabled={isSendingOtp}
                topMargin={12}
            />
        </View>
    );
};

export default Review;
