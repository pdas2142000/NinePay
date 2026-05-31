import { View } from 'react-native';
import React from 'react';
import { HistoryScreenStyles as styles } from './styles';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import useHistoryScreenViewModel from '../../../../viewmodels/content-viewmodels/history/useHistoryScreenViewModel';
import FilterIcon from '@svgs/filter.svg';
import { colors, IconProps } from '../../../../theme';
import IconButton from '../../../../components/common/icon-button/IconButton';
import ToggleButton from '../../../../components/common/toggle-button/ToggleButton';
import AnimateView from '../../../../components/common/animate-view/AnimateView';
import List from '../../../../components/common/list/List';
import { TransactionsData } from '../wallet-screen/transactions/Transactions';

const HistoryScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, selectedType, setSelectedType } =
        useHistoryScreenViewModel();
    return (
        <ContentLayout
            {...{
                screenName: 'History',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                enableRefresh: true,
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
            <View style={styles.np_transactions_list_container} >
                {TransactionsData?.map((item, index) => {
                    return (
                        <AnimateView
                            key={index}
                            translateY={20}
                            opacityValue={1}
                            initialScale={0.96}
                            scale={1}
                            duration={450}
                            delay={index * 100} // stagger animation
                        >
                            <List
                                {...{
                                    Data: item,
                                }}
                            />
                        </AnimateView>
                    );
                })}
            </View>
        </ContentLayout>
    );
};

export default HistoryScreen;
