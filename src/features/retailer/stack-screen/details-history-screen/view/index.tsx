/**React Imports */
import { Text, View } from 'react-native';
import React, { useMemo } from 'react';

/**Utils */
import { formatDate, formatWithCommas, timeFormatter } from '@utils';
import { navigate } from '@navigation/navigationService';

/**Components */
import { ContentLayout } from '@layout';
import ActionListCard from '@comp/action-list-card';
import ImageBox from '@comp/image-box';
import SearchBar from '@comp/search-bar';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';

/**ViewModel */
import useDetailsHistoryViewModel from '../viewmodel/useDetailsHistoryViewModel';

/**Styles */
import { DetailsHistoryScreenStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

const DetailsHistoryScreen: React.FC = () => {
    const {
        historyType,
        historyData,
        searchText,
        setSearchText,
        clearSearch,
        filterModal,
        setFilterModal,
        scrollY,
        onScroll,
        scrollRef,
    } = useDetailsHistoryViewModel();

    const filterConfig = useMemo(
        () => ({
            visible: filterModal,
            setVisible: setFilterModal,
            title: 'Filter',
            placement: 'headerBottom' as const,
            content: (
                <Text style={styles.np_filter_coming_soon}>
                    Filter is coming soon
                </Text>
            ),
        }),
        [filterModal, setFilterModal],
    );

    return (
        <ContentLayout
            screenName="History Details"
            isScreenBack={true}
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_content_container}
            headerBottomContent={
                historyType === 'BBPS' ? (
                    <SearchBar
                        value={searchText}
                        onChangeText={setSearchText}
                        onClear={clearSearch}
                        placeholder="Search bill payments"
                        accessibilityLabel="Search bill payment history"
                        clearAccessibilityLabel="Clear bill payment search"
                        style={styles.np_search_bar}
                    />
                ) : undefined
            }
            filterConfig={historyType === 'BBPS' ? filterConfig : undefined}
            headerChildren={
                historyType === 'BBPS' ? (
                    <View style={styles.np_image_box}>
                        <ImageBox
                            source={require('@images/bharat-connect/BC_primary.png')}
                            resizeMode="contain"
                        />
                    </View>
                ) : undefined
            }
        >
            {historyType === 'BBPS' ? (
                <View style={styles.np_history_list}>
                    {historyData.map((item) => {
                        const statusColor =
                            item.status === 'SUCCESS'
                                ? colors.np_green
                                : item.status === 'FAILED'
                                ? colors.np_error
                                : colors.np_orange;

                        return (
                            <ActionListCard
                                key={item.id}
                                title={item.billerName}
                                onPress={() =>
                                    navigate('TrackDetailsScreen', {
                                        id: item.id,
                                        type: 'BBPS_HISTORY',
                                        billPaymentData: item,
                                    })
                                }
                                accessibilityLabel={`Open ${item.billerName} bill payment details`}
                                titleAccessory={
                                    <View
                                        style={[
                                            styles.np_status_badge,
                                            {
                                                backgroundColor:
                                                    statusColor + '12',
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.np_status_text,
                                                { color: statusColor },
                                            ]}
                                        >
                                            {item.status}
                                        </Text>
                                    </View>
                                }
                                leading={
                                    <View style={styles.np_service_icon}>
                                        <ImageBox
                                            source={require('@images/bill.png')}
                                            resizeMode="contain"
                                        />
                                    </View>
                                }
                                subtitleContent={
                                    <Text style={styles.np_date_text}>
                                        {formatDate(
                                            item.transactionDate,
                                            'Do MMM YYYY',
                                        )}{' '}
                                        • {timeFormatter(item.transactionDate)}
                                    </Text>
                                }
                                trailing={
                                    <View style={styles.np_amount_box}>
                                        <RupeeIcon
                                            {...IconProps(11)}
                                            fill={colors.np_primary_dark}
                                        />
                                        <Text style={styles.np_amount_text}>
                                            {formatWithCommas(item.totalAmount)}
                                        </Text>
                                    </View>
                                }
                                stackTrailing
                                showChevron
                            />
                        );
                    })}
                </View>
            ) : (
                <Text>Comeing Soon.. </Text>
            )}
        </ContentLayout>
    );
};

export default DetailsHistoryScreen;
