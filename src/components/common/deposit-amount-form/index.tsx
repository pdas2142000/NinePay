/**React Imports */
import React from 'react';
import {
    Pressable,
    StyleProp,
    Text,
    TextInput,
    View,
    ViewStyle,
} from 'react-native';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { DepositAmountFormStyles as styles } from './styles';

export interface DepositQuickAmount {
    id: string;
    amount: number;
}

interface DepositAmountFormProps {
    label?: string | boolean | null;
    quickChoiceLabel?: string | boolean | null;
    value: string;
    onChangeText: (value: string) => void;
    onBlur?: () => void;
    quickAmounts?: DepositQuickAmount[];
    onQuickAmountSelect?: (item: DepositQuickAmount) => void;
    allowDecimal?: boolean;
    editable?: boolean;
    hasError?: boolean;
    helperText?: string | null;
    errorText?: string | null;
    embedded?: boolean;
    style?: StyleProp<ViewStyle>;
}

const sanitizeAmount = (value: string, allowDecimal: boolean) => {
    if (!allowDecimal) return value.replace(/[^0-9]/g, '');

    const sanitized = value.replace(/[^0-9.]/g, '');
    const [integer = '', ...decimalParts] = sanitized.split('.');
    const decimal = decimalParts.join('').slice(0, 2);

    return sanitized.includes('.') ? `${integer}.${decimal}` : integer;
};

const formatAmount = (value: string) => {
    if (!value) return '';

    const [integer, decimal] = value.split('.');
    const formattedInteger = Number(integer || 0).toLocaleString('en-IN');
    return decimal === undefined
        ? formattedInteger
        : `${formattedInteger}.${decimal}`;
};

const DepositAmountForm: React.FC<DepositAmountFormProps> = ({
    // label = 'Enter Amount',
    // quickChoiceLabel = 'Quick Choice',
    value,
    onChangeText,
    onBlur,
    quickAmounts = [],
    onQuickAmountSelect,
    allowDecimal = false,
    editable = true,
    hasError = false,
    helperText,
    errorText,
    embedded = false,
    style,
}) => {
    // const resolvedLabel =
    //     typeof label === 'string'
    //         ? label
    //         : label === true
    //         ? 'Enter Amount'
    //         : null;

    // const resolvedQuickChoiceLabel =
    //     typeof quickChoiceLabel === 'string'
    //         ? quickChoiceLabel
    //         : quickChoiceLabel === true
    //         ? 'Quick Choice'
    //         : null;

    return (
        <View
            style={[
                styles.np_deposit_form,
                embedded && styles.np_deposit_form_embedded,
                style,
            ]}
        >
            {/* {resolvedLabel ? (
                <Text style={styles.np_label}>{resolvedLabel}</Text>
            ) : null} */}
            <View
                style={[styles.np_amount_wrapper, hasError && styles.np_error]}
            >
                <RupeeIcon
                    {...IconProps(17)}
                    fill={value ? colors.np_text : colors.np_text + '80'}
                />
                <TextInput
                    keyboardType={allowDecimal ? 'decimal-pad' : 'number-pad'}
                    value={formatAmount(value)}
                    placeholder="0"
                    placeholderTextColor={colors.np_text + '80'}
                    selectionColor={colors.np_primary}
                    scrollEnabled={false}
                    multiline={false}
                    maxLength={10}
                    editable={editable}
                    style={styles.np_input}
                    onBlur={onBlur}
                    onChangeText={(text) =>
                        onChangeText(sanitizeAmount(text, allowDecimal))
                    }
                />
            </View>
            {errorText || helperText ? (
                <Text
                    style={[
                        styles.np_helper_text,
                        errorText && styles.np_helper_error,
                    ]}
                >
                    {errorText ?? helperText}
                </Text>
            ) : null}
            {quickAmounts.length > 0 && onQuickAmountSelect ? (
                <View style={styles.np_quick_choice_section}>
                    {/* {resolvedQuickChoiceLabel ? (
                        <Text style={styles.np_quick_choice_label}>
                            {resolvedQuickChoiceLabel}
                        </Text>
                    ) : null} */}
                    <View style={styles.np_quick_amounts}>
                        {quickAmounts.map((item) => (
                            <Pressable
                                key={item.id}
                                style={styles.np_quick_amount_card}
                                onPress={() => onQuickAmountSelect(item)}
                            >
                                <Text style={styles.np_quick_amount_text}>
                                    {item.amount}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                </View>
            ) : null}
        </View>
    );
};

export default DepositAmountForm;
