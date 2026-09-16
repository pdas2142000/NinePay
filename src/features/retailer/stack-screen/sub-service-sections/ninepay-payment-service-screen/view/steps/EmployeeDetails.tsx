import EmployeeSummary from './EmployeeSummary';
import useEmployeeDetailsViewModel from '../../viewmodel/useEmployeeDetailsViewModel';
import Button from '@comp/button';
import {
    DynamicDropdown,
    DynamicTextInput,
} from '../../../../../../../components/dynamic-fields';
import React from 'react';
import { View } from 'react-native';
import { NinepayPaymentServiceScreenStyles as styles } from '../styles';

const identifierOptions = [
    { id: 'mobile_number', value: 'CMS client mobile number' },
    { id: 'client_code', value: 'CMS client code' },
];

const EmployeeDetails: React.FC = () => {
    const {
        control,
        onGetEmployeeDetails,
        isLoading,
        employeeData,
        onContinue,
        selectedIdentifierType,
        identifierType,
    } = useEmployeeDetailsViewModel();

    const isMobileNumberSelection =
        selectedIdentifierType === identifierType.MOBILE_NUMBER;

    return (
        <>
            <View style={styles.np_fields}>
                <DynamicDropdown
                    name="identifierType"
                    control={control}
                    label="CMS client type"
                    options={identifierOptions}
                    required
                    rules={{
                        validate: (value) =>
                            Boolean(value) || 'Select CMS client type',
                    }}
                />
                <DynamicTextInput
                    name="employeeIdentifier"
                    control={control}
                    containerStyle={styles.np_employee_input}
                    label={
                        isMobileNumberSelection
                            ? 'Mobile Number'
                            : 'CMS client code'
                    }
                    required
                    keyboardType={
                        isMobileNumberSelection ? 'numeric' : 'default'
                    }
                    numericOnly={isMobileNumberSelection}
                    maxLength={isMobileNumberSelection ? 10 : undefined}
                    rules={{
                        validate: (value) => {
                            const trimmedValue = String(value ?? '').trim();
                            if (!trimmedValue) {
                                return isMobileNumberSelection
                                    ? 'Enter mobile number'
                                    : 'Enter CMS client code';
                            }
                            if (
                                isMobileNumberSelection &&
                                !/^\d{10}$/.test(trimmedValue)
                            ) {
                                return 'Enter a valid 10-digit mobile number';
                            }
                            return true;
                        },
                    }}
                />
            </View>
            <Button
                title="Get Details"
                onPress={onGetEmployeeDetails}
                loading={isLoading}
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
