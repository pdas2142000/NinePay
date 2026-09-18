import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import RightIcon from '@svgs/angle-right.svg';
import { colors, IconProps } from '@theme';

import { DetailsCommercialsStyles as styles } from './styles';
import LoaderBox from '@comp/loader-box';

const formatCurrencyValue = (
    value: string | number | null | undefined,
): { formatted: string; isNegative: boolean } => {
    if (value === null || value === undefined || value === '') {
        return { formatted: '--', isNegative: false };
    }

    const numericValue =
        typeof value === 'number'
            ? value
            : Number(String(value).replace(/[^0-9.-]/g, ''));

    if (!Number.isFinite(numericValue)) {
        return { formatted: String(value), isNegative: false };
    }

    const absoluteValue = Math.abs(numericValue);
    const formatted = `₹${absoluteValue.toFixed(2)}`;

    return {
        formatted:
            numericValue < 0 ? `-₹${absoluteValue.toFixed(2)}` : formatted,
        isNegative: numericValue < 0,
    };
};

export interface CommercialChargeItem {
    label: string;
    value: string | number | null | undefined;
    hint?: string;
}

export interface CommercialDetails {
    items: CommercialChargeItem[];
    total?: string | number | null;
    totalLabel?: string;
}

interface DetailsCommercialsProps {
    details?: CommercialDetails | null;
    onViewDetails?: () => void | Promise<void>;
}

const DetailsCommercials: React.FC<DetailsCommercialsProps> = ({
    details,
    onViewDetails,
}) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleViewDetails = async () => {
        if (isExpanded) {
            setIsExpanded(false);
            return;
        }

        setIsExpanded(true);
        if (onViewDetails) {
            await onViewDetails();
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerContentWrapper}>
                    <View style={styles.headerIndicator} />
                    <View style={styles.headerContent}>
                        <Text style={styles.title} numberOfLines={1}>
                            Commission Breakdown
                        </Text>

                        <Text style={styles.subtitle} numberOfLines={2}>
                            View all charges and deductions
                        </Text>
                    </View>
                </View>

                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={handleViewDetails}
                    style={styles.action}
                    accessibilityRole="button"
                    accessibilityLabel={`${
                        isExpanded ? 'Hide' : 'View'
                    } payment breakdown`}
                >
                    <Text style={styles.actionText}>
                        {isExpanded ? 'Hide' : 'View'} Details
                    </Text>

                    <RightIcon
                        {...IconProps(13)}
                        fill={colors.np_primary}
                        transform={isExpanded ? 'rotate(90 12 12)' : undefined}
                    />
                </TouchableOpacity>
            </View>

            {isExpanded && (
                <View style={styles.details}>
                    {!details ? (
                        <LoaderBox />
                    ) : (
                        <>
                            {details.items.map((item) => {
                                const { formatted, isNegative } =
                                    formatCurrencyValue(item.value);
                                const isGrossCommission =
                                    item.label === 'Gross Commission';
                                const isTaxRow = ['GST', 'TDS'].includes(
                                    item.label,
                                );
                                const isTotalTax = item.label === 'Total Tax';

                                return (
                                    <View
                                        key={item.label}
                                        style={[
                                            styles.row,
                                            isGrossCommission &&
                                                styles.grossRow,
                                            isTotalTax && styles.taxTotalRow,
                                        ]}
                                    >
                                        <View style={styles.copy}>
                                            <Text style={styles.label}>
                                                {item.label}
                                            </Text>

                                            {item.hint ? (
                                                <Text style={styles.hint}>
                                                    {item.hint}
                                                </Text>
                                            ) : null}
                                        </View>

                                        <Text
                                            style={[
                                                styles.value,
                                                isGrossCommission &&
                                                    styles.valuePositive,
                                                isTaxRow &&
                                                    styles.valueNegative,
                                                isTotalTax &&
                                                    styles.taxTotalValue,
                                                !isGrossCommission &&
                                                    !isTaxRow &&
                                                    isNegative &&
                                                    styles.valueNegative,
                                            ]}
                                        >
                                            {formatted}
                                        </Text>
                                    </View>
                                );
                            })}

                            {details.total !== undefined ? (
                                <View style={[styles.row, styles.totalRow]}>
                                    <Text style={styles.totalLabel}>
                                        {details.totalLabel ?? 'Total charges'}
                                    </Text>

                                    <Text style={styles.totalValue}>
                                        {details.total === null ||
                                        details.total === undefined ||
                                        details.total === ''
                                            ? '--'
                                            : formatCurrencyValue(details.total)
                                                  .formatted}
                                    </Text>
                                </View>
                            ) : null}
                        </>
                    )}
                </View>
            )}
        </View>
    );
};

export default DetailsCommercials;
