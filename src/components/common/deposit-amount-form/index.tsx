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

/** Format the display only; keep the form value free of commas. */
export const formatDepositAmount = (value: string) => {
    if (!value) return '';
    const [integer, decimal] = value.replace(/,/g, '').split('.');
    const digits = (integer || '0').replace(/^0+(?=\d)/, '');
    const lastThree = digits.slice(-3);
    const prefix = digits.slice(0, -3);
    const grouped = prefix
        ? `${prefix.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${lastThree}`
        : lastThree;
    return decimal === undefined ? grouped : `${grouped}.${decimal}`;
};

const belowTwenty = [
    '',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
    'Ten',
    'Eleven',
    'Twelve',
    'Thirteen',
    'Fourteen',
    'Fifteen',
    'Sixteen',
    'Seventeen',
    'Eighteen',
    'Nineteen',
];
const tens = [
    '',
    '',
    'Twenty',
    'Thirty',
    'Forty',
    'Fifty',
    'Sixty',
    'Seventy',
    'Eighty',
    'Ninety',
];

const belowThousandToWords = (amount: number): string => {
    if (amount < 20) return belowTwenty[amount];
    if (amount < 100) {
        return `${tens[Math.floor(amount / 10)]}${
            amount % 10 ? ` ${belowTwenty[amount % 10]}` : ''
        }`;
    }

    return `${belowTwenty[Math.floor(amount / 100)]} Hundred${
        amount % 100 ? ` ${belowThousandToWords(amount % 100)}` : ''
    }`;
};

export const amountToIndianWords = (amount: number): string => {
    if (amount === 0) return 'Zero';

    const units: Array<[number, string]> = [
        [1000000000000000, 'Padma'],
        [10000000000000, 'Neel'],
        [100000000000, 'Kharab'],
        [1000000000, 'Arab'],
        [10000000, 'Crore'],
        [100000, 'Lakh'],
        [1000, 'Thousand'],
    ];
    let remaining = amount;
    const parts: string[] = [];

    units.forEach(([value, label]) => {
        const count = Math.floor(remaining / value);
        if (count > 0) {
            parts.push(`${belowThousandToWords(count)} ${label}`);
            remaining %= value;
        }
    });
    if (remaining > 0) parts.push(belowThousandToWords(remaining));

    return parts.join(' ');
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
    const displayValue = formatDepositAmount(value);
    const numericValue = Number(value);
    const amountInWords =
        /^\d+$/.test(value) &&
        Number.isSafeInteger(numericValue) &&
        numericValue > 0
            ? `Rupees ${amountToIndianWords(numericValue)} only`
            : null;
    return (
        <View
            style={[
                styles.np_deposit_form,
                embedded && styles.np_deposit_form_embedded,
                style,
            ]}
        >
            <View
                style={[styles.np_amount_wrapper, hasError && styles.np_error]}
            >
                <RupeeIcon
                    {...IconProps(17)}
                    fill={value ? colors.np_text : colors.np_text + '80'}
                />
                <TextInput
                    keyboardType={allowDecimal ? 'decimal-pad' : 'number-pad'}
                    value={displayValue}
                    placeholder="0"
                    placeholderTextColor={colors.np_text + '80'}
                    selectionColor={colors.np_primary}
                    scrollEnabled
                    multiline={false}
                    editable={editable}
                    style={[
                        styles.np_input,
                        displayValue.length > 12 &&
                            styles.np_input_large_amount,
                    ]}
                    onBlur={onBlur}
                    onChangeText={(text) =>
                        onChangeText(sanitizeAmount(text, allowDecimal))
                    }
                />
            </View>
            {amountInWords ? (
                <View style={styles.np_amount_in_words_container}>
                    <Text
                        style={styles.np_amount_in_words}
                        accessibilityLiveRegion="polite"
                    >
                        {amountInWords}
                    </Text>
                </View>
            ) : null}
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
                                    {formatDepositAmount(String(item.amount))}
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
