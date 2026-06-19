/**React Imports */
import { View, Text, FlatList } from 'react-native';
import React from 'react';

/**Local Import */
import { ProgresRequestStyles as styles } from './styles';
import { colors, IconProps, ms } from '../../../../../theme';
import {
    ProgresRequestProps,
    TimelineItemViewProps,
} from '../../../../../models/content-models/track-request/TrackRequestSingle.model';

/**Main Export */
const ProgresRequest: React.FC<ProgresRequestProps> = ({ ProgressData }) => {
    return (
        <View style={{ marginTop: ms(5) }}>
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
        </View>
    );
};

export default ProgresRequest;

/**Time Line UI */
const TimelineItemView = ({ item, isLast }: TimelineItemViewProps) => {
    const Icon = item.Icon;
    return (
        <View style={styles.np_row}>
            {/* Timeline */}
            <View style={styles.np_left}>
                <View
                    style={[
                        styles.np_icon_wrapper,
                        item.active && styles.np_active_icon,
                    ]}
                >
                    <Icon
                        {...IconProps(item.size)}
                        fill={
                            item.active
                                ? colors.np_white
                                : colors.np_primary + '26'
                        }
                    />
                </View>
                {!isLast && (
                    <View
                        style={[
                            styles.np_line,
                            {
                                backgroundColor: item.active
                                    ? colors.np_primary
                                    : colors.np_primary + '08',
                            },
                        ]}
                    />
                )}
            </View>
            {/* Content */}
            <View style={styles.np_content}>
                {item.active ? (
                    <>
                        <Text style={styles.np_title}>{item.title}</Text>
                        <Text style={styles.np_description}>
                            {item.description}
                        </Text>
                    </>
                ) : (
                    <Text style={styles.np_wait_text}>
                        Waiting for Action...
                    </Text>
                )}
            </View>
        </View>
    );
};
