import { Text, View } from 'react-native';
import React from 'react';
import { HistoryScreenStyles as styles } from './styles';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import useHistoryScreenViewModel from '../../../../viewmodels/content-viewmodels/history/useHistoryScreenViewModel';

const HistoryScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef } = useHistoryScreenViewModel();
    return (
        <ContentLayout
            {...{
                screenName: 'Services',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
            }}
        >
            {/* <SearchBox
                placeholder="Search payments & transactions..."
                onSearch={setSearchText}
            /> */}
            <View>
                <Text style={styles.np_text}>helo</Text>
            </View>
        </ContentLayout>
    );
};

export default HistoryScreen;
