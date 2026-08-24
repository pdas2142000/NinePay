/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import useHistoryScreenViewModel from '../viewmodel/useHistoryScreenViewModel';
import { HistoryScreenStyles as styles } from './styles';

/**Components */
import ActionListCard from '@comp/action-list-card';
import ImageBox from '@comp/image-box';
import NotFound from '@comp/not-found';
import SearchBar from '@comp/search-bar';
import { ContentLayout } from '@layout';

/**Styles */
import { colors, IconProps } from '@theme';

/**Main Export */
const HistoryScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        serviceHistory,
        searchText,
        setSearchText,
        clearSearch,
    } = useHistoryScreenViewModel();

    return (
        <ContentLayout
            screenName="History"
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_content_container}
            
        >
            <SearchBar
                value={searchText}
                onChangeText={setSearchText}
                onClear={clearSearch}
                placeholder="Search history"
                accessibilityLabel="Search history"
                clearAccessibilityLabel="Clear history search"
                style={styles.np_search_bar}
            />
            {serviceHistory.length === 0 ? (
                <NotFound
                    title={
                        searchText.trim()
                            ? `No history found for "${searchText.trim()}"`
                            : 'No history available'
                    }
                    containerStyle={styles.np_state_container}
                    isShowAnim
                />
            ) : (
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
                                        <View style={styles.np_service_image}>
                                            <ImageBox
                                                source={item.imageSource}
                                                resizeMode="contain"
                                            />
                                        </View>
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
            )}
        </ContentLayout>
    );
};

export default HistoryScreen;
