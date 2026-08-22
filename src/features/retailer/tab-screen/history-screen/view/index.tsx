/**React Imports */
import React from 'react';
import { Image, View } from 'react-native';

/**Local Import */
import useHistoryScreenViewModel from '../viewmodel/useHistoryScreenViewModel';
import { HistoryScreenStyles as styles } from './styles';

/**Components */
import ActionListCard from '@comp/action-list-card';
import { ContentLayout } from '@layout';

/**Styles */
import { colors, IconProps } from '@theme';

/**Main Export */
const HistoryScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, serviceHistory } =
        useHistoryScreenViewModel();

    return (
        <ContentLayout
            screenName="History"
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_content_container}
        >
            <View style={styles.np_content_wrapper}>
                {serviceHistory.map((item) => {
                    const Icon = item.Icon;

                    return (
                        <ActionListCard
                            key={item.id}
                            title={item.title}
                            subtitle={item.subText}
                            onPress={item.action}
                            accessibilityLabel={`Open ${item.title}`}
                            leading={
                                item.imageSource ? (
                                    <Image
                                        source={item.imageSource}
                                        style={styles.np_service_image}
                                        resizeMode="contain"
                                    />
                                ) : Icon ? (
                                    <Icon
                                        {...IconProps(item.size)}
                                        fill={colors.np_primary}
                                    />
                                ) : null
                            }
                            showChevron
                        />
                    );
                })}
            </View>
        </ContentLayout>
    );
};

export default HistoryScreen;
