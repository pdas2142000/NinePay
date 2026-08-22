/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Components */
import { ContentLayout } from '@layout';
import SectionHeader from '@comp/section-header';

/**ViewModel */
import useDetailsHistoryViewModel from '../viewmodel/useDetailsHistoryViewModel';

/**Styles */
import { DetailsHistoryScreenStyles as styles } from './styles';

const DetailsHistoryScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        screenTitle,
        sectionTitle,
        sectionSubtitle,
        description,
        emptyMessage,
    } = useDetailsHistoryViewModel();

    return (
        <ContentLayout
            screenName={screenTitle}
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_content}
        >
            <SectionHeader title={sectionTitle} subtitle={sectionSubtitle} />
            <View style={styles.np_info_card}>
                <Text style={styles.np_info_title}>{screenTitle}</Text>
                <Text style={styles.np_info_description}>{description}</Text>
                <Text style={styles.np_empty_text}>{emptyMessage}</Text>
            </View>
        </ContentLayout>
    );
};

export default DetailsHistoryScreen;
