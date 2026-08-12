import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import useTrackRequestViewModel from '../viewmodel/useTrackRequestViewModel';

import { ContentLayout } from '@layout';

import { colors, IconProps } from '@theme';
import { TrackRequestScreenStyles as styles } from './styles';

import RightIcon from '@svgs/angle-right.svg';
import SupportIcon from '@svgs/support.svg';

const TrackRequestScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY, serviceRequests } =
        useTrackRequestViewModel();

    return (
        <ContentLayout
            screenName="Track Request"
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            isScreenBack
        >
            <View style={styles.np_intro_card}>
                <View style={styles.np_intro_decor_one} />
                <View style={styles.np_intro_decor_two} />
                <View style={styles.np_intro_icon}>
                    <SupportIcon {...IconProps(21)} fill={colors.np_white} />
                </View>
                <View style={styles.np_intro_copy}>
                    <Text style={styles.np_intro_title}>
                        Track your requests
                    </Text>
                    <Text style={styles.np_intro_text}>
                        Choose a request type to view its latest status and
                        history.
                    </Text>
                </View>
            </View>

            <View style={styles.np_section_heading}>
                <View style={styles.np_heading_accent} />
                <View>
                    <Text style={styles.np_section_title}>Request Types</Text>
                    <Text style={styles.np_section_caption}>
                        Select a category to continue
                    </Text>
                </View>
            </View>

            <View style={styles.np_content_wrapper}>
                {serviceRequests.map((item) => {
                    const Icon = item.Icon;

                    return (
                        <TouchableOpacity
                            key={item.id}
                            activeOpacity={0.75}
                            style={styles.np_request_card}
                            onPress={item.action}
                            accessibilityRole="button"
                            accessibilityLabel={`Open ${item.title}`}
                        >
                            <View style={styles.np_icon_box}>
                                <Icon
                                    {...IconProps(item.size)}
                                    fill={colors.np_primary}
                                />
                            </View>
                            <View style={styles.np_request_copy}>
                                <View style={styles.np_title_row}>
                                    <Text
                                        style={styles.np_file_name_text}
                                        numberOfLines={1}
                                    >
                                        {item.title}
                                    </Text>
                                    <View style={styles.np_type_badge}>
                                        <Text style={styles.np_type_text}>
                                            {item.type}
                                        </Text>
                                    </View>
                                </View>
                                <Text
                                    style={styles.np_file_size_text}
                                    numberOfLines={2}
                                >
                                    {item.subText}
                                </Text>
                            </View>
                            <View style={styles.np_direction_box}>
                                <RightIcon
                                    {...IconProps(15)}
                                    fill={colors.np_primary}
                                />
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </ContentLayout>
    );
};

export default TrackRequestScreen;
