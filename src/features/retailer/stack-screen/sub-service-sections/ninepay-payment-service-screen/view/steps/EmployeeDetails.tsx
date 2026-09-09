import useEmployeeDetailsViewModel from '../../viewmodel/useEmployeeDetailsViewModel';
import Button from '@comp/button';
import DynamicTextInput from '../../../../../../../components/dynamic-fields/text-input';
import React from 'react';
import { Text, View } from 'react-native';
import SectionHeader from '@comp/section-header';
import Pulse from '@comp/pulse';
import UserIcon from '@svgs/user.svg';
import { colors, IconProps } from '@theme';
import { NinepayPaymentServiceScreenStyles as styles } from '../styles';

/** Sample employee details until the lookup API is connected. */
const employeeDetails = [
    { label: 'Employee ID', value: 'EMP1023' },
    { label: 'Phone Number', value: '+91 98765 43210' },
    { label: 'Department', value: 'Operations' },
    { label: 'Branch', value: 'Kolkata - Main Branch' },
];

const EmployeeDetails: React.FC = () => {
    const { control, onGetEmployeeDetails, employeeData, onContinue } =
        useEmployeeDetailsViewModel();
    return (
        <>
            <View style={styles.np_fields}>
                <DynamicTextInput
                    name="employeeIdentifier"
                    control={control}
                    containerStyle={styles.np_employee_input}
                    label="Employee ID or Phone Number"
                    required
                    rules={{
                        validate: (value) =>
                            Boolean(value.trim()) ||
                            'Enter employee ID or phone number',
                    }}
                />
            </View>
            <Button
                title="Get Details"
                onPress={onGetEmployeeDetails}
                topMargin={10}
            />

            {employeeData && (
                <View style={styles.np_employee_section}>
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
                                    Rohit Kumar
                                </Text>
                                <Text style={styles.np_employee_role}>
                                    Cash Collection Executive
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
                                        {value}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                    <Button
                        title="Continue"
                        onPress={onContinue}
                        topMargin={20}
                    />
                </View>
            )}
        </>
    );
};

export default EmployeeDetails;
