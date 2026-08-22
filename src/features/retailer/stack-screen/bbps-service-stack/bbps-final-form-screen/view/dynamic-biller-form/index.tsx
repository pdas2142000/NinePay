/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Libraries */
import type { Control } from 'react-hook-form';

/**Components */
import Button from '@comp/button';
import {
    DynamicDropdown,
    DynamicTextInput,
    type DynamicDropdownOption,
} from '../../../../../../../components/dynamic-fields';

/**Types */
import type {
    BbpsDynamicFormValues,
    BbpsInputParam,
} from '../../model/bbpsFinalForm.model';

/**Styles */
import { BbpsDynamicFormStyles as styles } from './styles';
import { ms } from '@core/theme';

interface BbpsDynamicFormProps {
    inputParams: BbpsInputParam[];
    control: Control<BbpsDynamicFormValues>;
    onSubmit: () => void;
    isSubmitting: boolean;
    isDirectPay: boolean;
}

const getDropdownOptions = (values: unknown): DynamicDropdownOption[] => {
    const options = Array.isArray(values)
        ? values
        : typeof values === 'string'
        ? values.split(',')
        : [];

    return options
        .map((value) => String(value).trim())
        .filter(Boolean)
        .map((value) => ({ id: value, value }));
};

const isRequiredParam = (param: BbpsInputParam) =>
    !(
        param.isOptional === true ||
        String(param.isOptional).toLowerCase() === 'true'
    );

const getValidationPattern = (pattern: string | null) => {
    if (!pattern) return undefined;

    try {
        return new RegExp(pattern);
    } catch {
        return undefined;
    }
};

const BbpsDynamicForm: React.FC<BbpsDynamicFormProps> = ({
    inputParams,
    control,
    onSubmit,
    isSubmitting,
    isDirectPay,
}) => (
    <View style={styles.np_form}>
        {inputParams.map((param) => {
            const dropdownOptions = getDropdownOptions(param.values);
            const minLength = Number(param.minLength);
            const maxLength = Number(param.maxLength);
            const isRequired = isRequiredParam(param);
            const pattern = getValidationPattern(param.regEx);

            if (dropdownOptions.length > 0) {
                return (
                    <DynamicDropdown
                        key={param.paramName}
                        name={param.paramName}
                        control={control}
                        label={param.paramName}
                        options={dropdownOptions}
                        required={isRequired}
                        rules={{
                            required: isRequired
                                ? `${param.paramName} is required`
                                : false,
                        }}
                    />
                );
            }

            const isNumeric = param.dataType?.toUpperCase() === 'NUMERIC';

            return (
                <DynamicTextInput
                    key={param.paramName}
                    name={param.paramName}
                    control={control}
                    label={param.paramName}
                    required={isRequired}
                    numericOnly={isNumeric}
                    keyboardType={isNumeric ? 'numeric' : 'default'}
                    maxLength={
                        Number.isFinite(maxLength) && maxLength > 0
                            ? maxLength
                            : undefined
                    }
                    rules={{
                        required: isRequired
                            ? `${param.paramName} is required`
                            : false,
                        minLength:
                            Number.isFinite(minLength) && minLength > 0
                                ? {
                                      value: minLength,
                                      message: `${param.paramName} must be at least ${minLength} characters`,
                                  }
                                : undefined,
                        pattern: pattern
                            ? {
                                  value: pattern,
                                  message: `Enter a valid ${param.paramName.toLowerCase()}`,
                              }
                            : undefined,
                    }}
                />
            );
        })}
        <View style={{ gap: ms(20) }}>
            <View style={styles.np_consent_note}>
                <Text style={styles.np_consent_text}>
                    {isDirectPay
                        ? 'By continuing, you consent to process this recharge through Bharat Connect.'
                        : 'By continuing, you consent to fetch your bill details from the selected biller through Bharat Connect.'}
                </Text>
            </View>
            <Button
                title={isDirectPay ? 'Continue' : 'Fetch Bill'}
                onPress={onSubmit}
                loading={isSubmitting}
                disabled={isSubmitting}
                topMargin={0}
            />
        </View>
    </View>
);

export default BbpsDynamicForm;
