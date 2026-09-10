import React from 'react';
import { Text, View } from 'react-native';
import SectionHeader from '@comp/section-header';
import Pulse from '@comp/pulse';
import UserIcon from '@svgs/user.svg';
import { colors, IconProps } from '@theme';
import type { Employee } from '@store/payment-service/paymentService.store';
import { NinepayPaymentServiceScreenStyles as styles } from '../styles';

const EmployeeSummary: React.FC<{ employee: Employee }> = ({ employee }) => {
    const employeeDetails = [
        { label: 'Employee ID', value: employee.employeeId },
        { label: 'Phone Number', value: employee.phoneNumber },
        { label: 'Department', value: employee.department },
        { label: 'Branch', value: employee.branch },
    ];
    return (
        <>
                    <SectionHeader
                        title="Employee Details"
                        subtitle="Review employee information"
                    >
                        <View
                            style={styles.np_verified}
                            accessibilityLabel="Verified"
                        >
                            <Pulse size={6} color={colors.np_green} />
                            <Text style={styles.np_verified_text}>
                                Verified
                            </Text>
                        </View>
                    </SectionHeader>
                    <View style={styles.np_employee_card}>
                        <View style={styles.np_employee_identity}>
                            <View style={styles.np_employee_avatar}>
                                <UserIcon
                                    {...IconProps(30)}
                                    fill={colors.np_primary}
                                />
                            </View>
                            <View style={styles.np_employee_copy}>
                                <Text style={styles.np_employee_name}>
                                    {employee.name}
                                </Text>
                                <Text style={styles.np_employee_role}>
                                    {employee.role ?? '—'}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.np_employee_grid}>
                            {employeeDetails.map(({ label, value }) => (
                                <View
                                    key={label}
                                    style={styles.np_employee_field}
                                >
                                    <View style={styles.np_employee_label_row}>
                                        <View style={styles.np_employee_dot} />
                                        <Text style={styles.np_employee_label}>
                                            {label}
                                        </Text>
                                    </View>
                                    <Text style={styles.np_employee_value}>
                                        {value ?? '—'}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
        </>
    );
};
export default EmployeeSummary;
