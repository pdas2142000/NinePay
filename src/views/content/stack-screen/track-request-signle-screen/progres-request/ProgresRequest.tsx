/**React Imports */
import { View, Text, FlatList } from 'react-native';
import React from 'react';

/**Local Import */
import { ProgresRequestStyles as styles } from './styles';
import { colors } from '../../../../../theme';
import {
    ProgresRequestProps,
    TimelineItemViewProps,
} from '../../../../../models/content-models/track-request/TrackRequestSingle.model';

/**Main Export */
const ProgresRequest: React.FC<ProgresRequestProps> = ({ ProgressData }) => {
    return (
        <FlatList
            data={ProgressData}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item, index }) => (
                <TimelineItemView
                    item={item}
                    isLast={index === ProgressData.length - 1}
                />
            )}
        />
    );
};

export default ProgresRequest;

/**Time Line UI */
const TimelineItemView = ({ item, isLast }: TimelineItemViewProps) => {
    return (
        <View style={styles.row}>
            {/* Timeline */}
            <View style={styles.left}>
                <View
                    style={[
                        styles.iconWrapper,
                        item.active && styles.activeIcon,
                    ]}
                >
                    <Text style={styles.icon}>I</Text>
                </View>
                {!isLast && (
                    <View
                        style={[
                            styles.line,
                            {
                                backgroundColor: item.active
                                    ? colors.np_primary
                                    : colors.np_text + '33',
                            },
                        ]}
                    />
                )}
            </View>
            {/* Content */}
            <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
            </View>
        </View>
    );
};
