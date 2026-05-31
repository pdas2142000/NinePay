import { View } from 'react-native';
import React from 'react';
import { HistoryScreenStyles as styles } from './styles';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import useHistoryScreenViewModel from '../../../../viewmodels/content-viewmodels/history/useHistoryScreenViewModel';
import FilterIcon from '@svgs/filter.svg';
import { colors, IconProps } from '../../../../theme';
import IconButton from '../../../../components/common/icon-button/IconButton';
import ToggleButton from '../../../../components/common/toggle-button/ToggleButton';
import List from '../../../../components/common/list/List';
import { TransactionsData } from '../wallet-screen/transactions/Transactions';
import { AnimatedFlatList } from '../../../../components/common/animated-list/AnimatedList';
import HistorySkeleton from './history-skeleton/HistorySkeleton';

const HistoryScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, selectedType, setSelectedType } =
        useHistoryScreenViewModel();

    const isLoading = true;
    return (
        <ContentLayout
            {...{
                screenName: 'History',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                enableRefresh: true,
                isScrollWhenLoading: isLoading,
                headerChildren: (
                    <IconButton
                        {...{
                            onPress: () => {
                                console.log('filter btn click');
                            },
                        }}
                    >
                        <FilterIcon
                            {...IconProps(17)}
                            fill={colors.np_primary}
                        />
                    </IconButton>
                ),
                headerBottomContent: (
                    <ToggleButton
                        options={[
                            { label: 'Pay In', value: 'payin' },
                            { label: 'Pay Out', value: 'payout' },
                        ]}
                        value={selectedType}
                        onChange={setSelectedType}
                    />
                ),
            }}
        >
            {isLoading ? (
                <HistorySkeleton />
            ) : (
                <View style={styles.np_transactions_list_container}>
                    <AnimatedFlatList
                        data={TransactionsData}
                        keyExtractor={(item) => item.id.toString()}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => <List Data={item} />}
                        scrollEnabled={false}
                        itemSpacing={15}
                    />
                </View>
            )}
        </ContentLayout>
    );
};

export default HistoryScreen;
