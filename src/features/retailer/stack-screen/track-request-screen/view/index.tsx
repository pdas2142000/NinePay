import React from 'react';
import { Text, View } from 'react-native';

import useTrackRequestViewModel from '../viewmodel/useTrackRequestViewModel';

import { ContentLayout } from '@layout';

import { colors, IconProps } from '@theme';
import { TrackRequestScreenStyles as styles } from './styles';

import SupportIcon from '@svgs/support.svg';
import SectionHeader from '@comp/section-header';
import ActionListCard from '@comp/action-list-card';
import IntroBanner from '@comp/intro-banner';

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
            <IntroBanner
                title="Track your requests"
                description="Choose a request type to view its latest status and history."
                icon={<SupportIcon {...IconProps(21)} fill={colors.np_white} />}
            />

            <SectionHeader
                title="Request Types"
                subtitle="Select a category to continue"
                style={styles.np_section_heading}
            />

            <View style={styles.np_content_wrapper}>
                {serviceRequests.map((item) => {
                    const Icon = item.Icon;

                    return (
                        <ActionListCard
                            key={item.id}
                            title={item.title}
                            subtitle={item.subText}
                            onPress={item.action}
                            accessibilityLabel={`Open ${item.title}`}
                            leading={
                                <Icon
                                    {...IconProps(item.size)}
                                    fill={colors.np_primary}
                                />
                            }
                            titleAccessory={
                                <View style={styles.np_type_badge}>
                                    <Text style={styles.np_type_text}>
                                        {item.type}
                                    </Text>
                                </View>
                            }
                            showChevron
                        />
                    );
                })}
            </View>
        </ContentLayout>
    );
};

export default TrackRequestScreen;
