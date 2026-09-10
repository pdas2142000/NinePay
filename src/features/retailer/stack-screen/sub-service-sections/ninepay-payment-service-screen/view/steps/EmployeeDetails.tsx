import EmployeeSummary from './EmployeeSummary';
import useEmployeeDetailsViewModel from '../../viewmodel/useEmployeeDetailsViewModel';
import Button from '@comp/button';
import DynamicTextInput from '../../../../../../../components/dynamic-fields/text-input';
import React from 'react';
import { View } from 'react-native';
import { NinepayPaymentServiceScreenStyles as styles } from '../styles';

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
                    <EmployeeSummary employee={employeeData} />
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
