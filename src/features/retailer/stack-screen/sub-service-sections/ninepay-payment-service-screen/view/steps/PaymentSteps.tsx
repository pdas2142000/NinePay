import React from 'react';
import { Text, TextInput, View } from 'react-native';
import SectionHeader from '@comp/section-header';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import { NinepayPaymentServiceScreenStyles as styles } from '../styles';

const PaymentSteps: React.FC = () => {
    const { step, denominations, setDenomination, review } =
        usePaymentServiceStore();
    const total = denominations.reduce(
        (sum, item) => sum + item.value * item.count,
        0,
    );

    return (
        <View style={styles.np_employee_section}>
            <SectionHeader
                title={
                    step === 2
                        ? 'Set Denomination'
                        : step === 3
                        ? 'Review'
                        : 'Verification'
                }
            />
            <View style={styles.np_employee_card}>
                {step === 2 ? (
                    <>
                        {[500, 200, 100, 50, 20, 10, 5, 2, 1].map((value) => (
                            <View
                                key={value}
                                style={styles.np_denomination_row}
                            >
                                <Text style={styles.np_employee_value}>
                                    ₹{value}
                                </Text>
                                <TextInput
                                    accessibilityLabel={`Number of ₹${value} notes or coins`}
                                    style={styles.np_quantity}
                                    keyboardType="number-pad"
                                    placeholder="0"
                                    maxLength={6}
                                    value={String(
                                        denominations.find(
                                            (item) => item.value === value,
                                        )?.count ?? '',
                                    )}
                                    onChangeText={(text) =>
                                        setDenomination(
                                            value,
                                            Number(text.replace(/\D/g, '')),
                                        )
                                    }
                                />
                            </View>
                        ))}
                        <Text style={styles.np_employee_name}>
                            Total: ₹{total}
                        </Text>
                    </>
                ) : step === 3 ? (
                    <>
                        <Text style={styles.np_employee_name}>
                            {review?.employee.name}
                        </Text>
                        <Text style={styles.np_employee_value}>
                            {review?.employee.employeeId}
                        </Text>
                        {review?.denominations.map((item) => (
                            <Text
                                key={item.value}
                                style={styles.np_employee_value}
                            >
                                ₹{item.value} × {item.count} = ₹
                                {item.value * item.count}
                            </Text>
                        ))}
                        <Text style={styles.np_employee_name}>
                            Total: ₹{review?.total}
                        </Text>
                    </>
                ) : (
                    <Text style={styles.np_employee_value}>
                        Verification pending. Verification service is not
                        connected yet.
                    </Text>
                )}
            </View>
        </View>
    );
};

export default PaymentSteps;
