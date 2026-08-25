/** React Imports */
import React from 'react';
import { View } from 'react-native';

/** Local Imports */
import { AddBankAccountScreenStyles as styles } from '../styles';

/** Components */
import { Skeleton } from '@comp/skeleton';

/** Styles */
import { ms } from '@theme';

/** Main Export */
const BankSkeleton: React.FC = () => {

    return (
        <View style={{ gap: ms(14) }}>
            {[1, 2].map((item) => (
                <View key={item} style={styles.np_bank_card}>
                    {/* Header */}
                    <View style={styles.np_bank_card_top}>
                        <View style={styles.np_bank_identity_box}>
                            <Skeleton width={ms(40)} height={ms(40)} borderRadius={ms(11)} />
                            <View style={{ gap: ms(6), flex: 1 }}>
                                <Skeleton width="60%" height={ms(14)} borderRadius={ms(4)} />
                                <Skeleton width="40%" height={ms(10)} borderRadius={ms(4)} />
                            </View>
                        </View>
                        <Skeleton width={ms(54)} height={ms(22)} borderRadius={ms(20)} />
                    </View>

                    {/* Info rows */}
                    <View style={styles.np_bank_grid}>
                        <View style={{ flex: 1, gap: ms(6) }}>
                            <Skeleton width={ms(70)} height={ms(9)} borderRadius={ms(3)} />
                            <Skeleton width="85%" height={ms(14)} borderRadius={ms(4)} />
                        </View>
                        <View style={{ flex: 1, gap: ms(6) }}>
                            <Skeleton width={ms(60)} height={ms(9)} borderRadius={ms(3)} />
                            <Skeleton width="75%" height={ms(14)} borderRadius={ms(4)} />
                        </View>
                    </View>

                    <View style={styles.np_bank_grid}>
                        <View style={{ flex: 1, gap: ms(6) }}>
                            <Skeleton width={ms(65)} height={ms(9)} borderRadius={ms(3)} />
                            <Skeleton width="80%" height={ms(14)} borderRadius={ms(4)} />
                        </View>
                        <View style={{ flex: 1, gap: ms(6) }}>
                            <Skeleton width={ms(55)} height={ms(9)} borderRadius={ms(3)} />
                            <Skeleton width="70%" height={ms(14)} borderRadius={ms(4)} />
                        </View>
                    </View>

                    {/* Address Box Skeleton */}
                    <Skeleton width="100%" height={ms(44)} borderRadius={ms(12)} />
                </View>
            ))}
        </View>
    );
};

export default BankSkeleton;