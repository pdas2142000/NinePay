import React from 'react';
import { Text, View } from 'react-native';
import { ContentLayout } from '@layout';
import IntroBanner from '@comp/intro-banner';
import SectionHeader from '@comp/section-header';
import ActionListCard from '@comp/action-list-card';
import NoticeCard from '@comp/notice-card';
import Spinner from '@comp/spinner';
import Button from '@comp/button';
import ShareIcon from '@svgs/share.svg';
import { colors, IconProps } from '@theme';
import useSocialLinksViewModel from '../viewmodel/useSocialLinksViewModel';
import { SocialLinksScreenStyles as styles } from './styles';

const SocialLinksScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        links,
        isPending,
        isError,
        refetch,
        isFetching,
        openLink,
    } = useSocialLinksViewModel();

    return (
        <ContentLayout
            screenName="Social Links"
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            isScreenBack
        >
            <IntroBanner
                title="Stay connected"
                description="Follow us for the latest news, videos, and updates."
                icon={<ShareIcon {...IconProps(20)} fill={colors.np_white} />}
            />
            <SectionHeader
                title="Social Links"
                subtitle="Connect with us on your preferred platform"
                style={styles.np_section_heading}
            />
            <View style={styles.np_list_box}>
                {isPending ? (
                    <Spinner size={24} />
                ) : isError ? (
                    <>
                        <NoticeCard
                            icon={
                                <ShareIcon
                                    {...IconProps(16)}
                                    fill={colors.np_primary}
                                />
                            }
                            title="Unable to load social links"
                            description="Please try again in a moment."
                        />
                        <Button
                            title="Retry"
                            onPress={() => {
                                refetch();
                            }}
                            loading={isFetching}
                            disabled={isFetching}
                        />
                    </>
                ) : links.length === 0 ? (
                    <NoticeCard
                        icon={
                            <ShareIcon
                                {...IconProps(16)}
                                fill={colors.np_primary}
                            />
                        }
                        title="No social links yet"
                        description="Check back later to connect with us."
                    />
                ) : (
                    links.map((item) => {
                        const Icon = item.Icon;
                        return (
                            <ActionListCard
                                key={item.key}
                                title={item.title}
                                onPress={() => {
                                    openLink(item.url);
                                }}
                                accessibilityLabel={`Open ${item.title}: ${item.url}`}
                                leading={<Icon {...IconProps(22)} />}
                                subtitleContent={
                                    <View>
                                        <Text
                                            style={styles.np_link_value}
                                            numberOfLines={1}
                                        >
                                            {item.url}
                                        </Text>
                                        <Text style={styles.np_link_hint}>
                                            {item.hint}
                                        </Text>
                                    </View>
                                }
                                showChevron
                            />
                        );
                    })
                )}
            </View>
        </ContentLayout>
    );
};

export default SocialLinksScreen;
