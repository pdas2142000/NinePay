import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import SectionHeader from '@comp/section-header';
import Button from '@comp/button';
import DepositAmountForm from '@comp/deposit-amount-form';
import useSetDenominationViewModel from '../../viewmodel/useSetDenominationViewModel';
import { NinepayPaymentServiceScreenStyles as styles } from '../styles';

const SetDenomination: React.FC = () => {
    const {
        items,
        depositAmount,
        setDepositAmount,
        totalDenominationAmount,
        totalNotesCount,
        formattedTotalAmount,
        handleIncrement,
        handleDecrement,
        handleCountChange,
        handleClearAll,
        onContinue,
    } = useSetDenominationViewModel();

    return (
        <View style={styles.np_employee_section}>
            <SectionHeader
                title="Deposit Amount"
                subtitle="Enter the amount you want to deposit"
            />
            <DepositAmountForm
                value={depositAmount}
                onChangeText={setDepositAmount}
            />

            <SectionHeader
                title="Add Denomination"
                subtitle="Enter the number of notes and coins"
            />

            <View style={styles.np_denomination_card}>
                {/* 3 Columns Header */}
                <View style={styles.np_denomination_header_row}>
                    <View style={styles.np_col_denomination}>
                        <Text style={styles.np_col_header}>Denomination</Text>
                    </View>
                    <View style={styles.np_col_count}>
                        <Text style={styles.np_col_header}>Count</Text>
                    </View>
                    <View style={styles.np_col_amount}>
                        <Text style={styles.np_col_header}>Amount</Text>
                    </View>
                </View>

                {/* Rows */}
                {items.map((item, index) => {
                    const NoteOrCoinImage = item.Image;
                    const isLast = index === items.length - 1;

                    return (
                        <View
                            key={item.value}
                            style={[
                                styles.np_denomination_row,
                                isLast && { borderBottomWidth: 0 },
                            ]}
                        >
                            {/* Column 1: Denomination + Image Box */}
                            <View
                                style={[
                                    styles.np_col_denomination,
                                    styles.np_denomination_info,
                                ]}
                            >
                                <View
                                    style={
                                        item.isCoin
                                            ? styles.np_coin_image_box
                                            : styles.np_note_image_box
                                    }
                                >
                                    <NoteOrCoinImage
                                        width="100%"
                                        height="100%"
                                    />
                                </View>
                                <Text style={styles.np_denomination_value}>
                                    {item.label}
                                </Text>
                            </View>

                            {/* Column 2: Count (- [input] +) */}
                            <View
                                style={[
                                    styles.np_col_count,
                                    styles.np_counter_group,
                                ]}
                            >
                                <Pressable
                                    onPress={() => handleDecrement(item.value)}
                                    disabled={item.count === 0}
                                    style={[
                                        styles.np_counter_btn,
                                        item.count === 0 &&
                                            styles.np_counter_btn_disabled,
                                    ]}
                                    hitSlop={{
                                        top: 6,
                                        bottom: 6,
                                        left: 6,
                                        right: 6,
                                    }}
                                    accessibilityLabel={`Decrease ₹${item.value} count`}
                                >
                                    <Text style={styles.np_counter_btn_text}>
                                        −
                                    </Text>
                                </Pressable>

                                <TextInput
                                    style={styles.np_counter_input}
                                    keyboardType="number-pad"
                                    placeholder="0"
                                    maxLength={5}
                                    value={item.countString}
                                    onChangeText={(text) =>
                                        handleCountChange(item.value, text)
                                    }
                                    accessibilityLabel={`Number of ₹${item.value} notes`}
                                />

                                <Pressable
                                    onPress={() => handleIncrement(item.value)}
                                    style={styles.np_counter_btn}
                                    hitSlop={{
                                        top: 6,
                                        bottom: 6,
                                        left: 6,
                                        right: 6,
                                    }}
                                    accessibilityLabel={`Increase ₹${item.value} count`}
                                >
                                    <Text style={styles.np_counter_btn_text}>
                                        +
                                    </Text>
                                </Pressable>
                            </View>

                            {/* Column 3: Amount */}
                            <View style={styles.np_col_amount}>
                                <Text
                                    style={[
                                        styles.np_amount_text,
                                        item.amount === 0 &&
                                            styles.np_amount_zero,
                                    ]}
                                    numberOfLines={1}
                                >
                                    {item.formattedAmount}
                                </Text>
                            </View>
                        </View>
                    );
                })}

                {/* Summary Footer */}
                <View style={styles.np_denomination_footer}>
                    <Text style={styles.np_denomination_total_count}>
                        Total Items: {totalNotesCount}
                    </Text>
                    <Text style={styles.np_denomination_total_amount}>
                        Total: {formattedTotalAmount}
                    </Text>
                </View>
            </View>

            <Button
                title="Clear All"
                onPress={handleClearAll}
                disabled={totalNotesCount === 0}
                topMargin={12}
            />

            <Button
                title="Continue"
                onPress={onContinue}
                disabled={totalDenominationAmount <= 0}
                topMargin={12}
            />
        </View>
    );
};

export default SetDenomination;
