/**React Imports */
import {
    NativeScrollEvent,
    NativeSyntheticEvent,
    RefreshControl,
    StyleProp,
    View,
    ViewStyle,
    Text,
} from 'react-native';
import React, { RefObject } from 'react';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/component/ScrollView';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/*Local Import*/
import { ContentLayoutStyles as styles } from './styles';
import { colors, IconProps, ms } from '@theme';

/**Library*/
import Animated, { SharedValue, useSharedValue } from 'react-native-reanimated';

/**Components */
import HomeHeader from '../../../features/retailer/tab-screen/home-screen/view/home-header/HomeHeader';
import Header from '@comp/header';
import { handleInfiniteScroll } from '@utils';
import Spinner from '@comp/spinner';
import IconButton from '@comp/icon-button';
import FilterIcon from '@svgs/filter.svg';
import ClearFilterIcon from '@svgs/clear-filter.svg';
import ActionModal from '@comp/action-modal';

interface ContentLayoutProps {
    scrollRef: RefObject<AnimatedScrollView | null>;
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
    homeHeaderAnimStyle?: any;
    scrollY: SharedValue<number>;
    isHomeHeader?: boolean;
    children: React.ReactNode;
    isScreenBack?: boolean;
    screenName?: string;
    containerStyle?: StyleProp<ViewStyle>;
    scrollStyle?: StyleProp<ViewStyle>;
    contentStyle?: StyleProp<ViewStyle>;
    headerChildren?: React.ReactNode;
    refreshing?: boolean;
    onRefresh?: () => void;
    enableRefresh?: boolean;
    refreshControlOffset?: number;
    headerBottomContent?: React.ReactNode;
    isScrollWhenLoading?: boolean;
    hideHeader?: boolean;

    onLoadMore?: () => void;
    loadingMore?: boolean;
    hasNextPage?: boolean;
    navBackType?: string;
    isNestedBack?: boolean;
    nestedBackHandler?: () => void;
    filterConfig?: FilterConfig;
}

type FilterConfig = {
    visible: boolean;
    setVisible: (value: boolean) => void;
    title: string;
    content: React.ReactNode;
    hasActiveFilter?: boolean;
    onClearFilter?: () => void;
    placement?: 'header' | 'headerBottom';
};

const ContentLayout: React.FC<ContentLayoutProps> = ({
    scrollRef,
    onScroll,
    homeHeaderAnimStyle,
    scrollY,
    isHomeHeader,
    children,
    isScreenBack,
    screenName,
    containerStyle,
    scrollStyle,
    contentStyle,
    headerChildren,
    refreshing = false,
    onRefresh,
    enableRefresh = false,
    refreshControlOffset,
    headerBottomContent,
    isScrollWhenLoading = false,
    hideHeader,
    onLoadMore,
    loadingMore,
    hasNextPage,
    navBackType,
    isNestedBack,
    nestedBackHandler,
    filterConfig,
}) => {
    const insets = useSafeAreaInsets();
    const defaultScrollY = useSharedValue(0);
    const refreshOffset =
        refreshControlOffset ?? (isHomeHeader ? insets.top + ms(20) : 0);
    const filterActions = filterConfig ? (
        <>
            <IconButton onPress={() => filterConfig.setVisible(true)}>
                <FilterIcon {...IconProps(17)} fill={colors.np_primary} />
            </IconButton>

            {filterConfig.hasActiveFilter && (
                <IconButton
                    onPress={filterConfig.onClearFilter}
                    btnStyles={styles.np_filter_button}
                >
                    <ClearFilterIcon
                        {...IconProps(16)}
                        fill={colors.np_error + 'E6'}
                    />
                </IconButton>
            )}
        </>
    ) : null;
    const hasHeaderBottomActions =
        filterConfig?.placement === 'headerBottom' && Boolean(filterActions);
    const bottomContent =
        headerBottomContent || hasHeaderBottomActions ? (
            <View style={styles.np_header_bottom_row}>
                {headerBottomContent ? (
                    <View style={styles.np_header_bottom_content}>
                        {headerBottomContent}
                    </View>
                ) : null}
                {hasHeaderBottomActions ? filterActions : null}
            </View>
        ) : undefined;

    return (
        <View style={[styles.np_container, containerStyle]}>
            {!hideHeader &&
                (isHomeHeader ? (
                    <Animated.View
                        pointerEvents="box-none"
                        style={[
                            styles.np_header_container,
                            homeHeaderAnimStyle,
                        ]}
                    >
                        <HomeHeader />
                    </Animated.View>
                ) : (
                    <Header
                        title={screenName}
                        isScreenBack={isScreenBack}
                        screenHeaderScrollValue={scrollY ?? defaultScrollY}
                        bottomContent={bottomContent}
                        navBackType={navBackType}
                        isNestedBack={isNestedBack}
                        nestedBackHandler={nestedBackHandler}
                    >
                        {headerChildren}
                        {filterConfig?.placement !== 'headerBottom' &&
                            filterActions}
                    </Header>
                ))}
            <Animated.ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                scrollEventThrottle={16}
                onScroll={onScroll}
                style={scrollStyle}
                contentContainerStyle={[styles.np_scroll_content, contentStyle]}
                keyboardShouldPersistTaps="always"
                scrollEnabled={!isScrollWhenLoading}
                onMomentumScrollEnd={({ nativeEvent }) =>
                    handleInfiniteScroll({
                        nativeEvent,
                        hasNextPage,
                        loadingMore,
                        onLoadMore,
                    })
                }
                refreshControl={
                    enableRefresh ? (
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            colors={[
                                colors.np_secondary,
                                colors.np_orange,
                                colors.np_black,
                            ]}
                            tintColor={colors.np_primary}
                            progressViewOffset={refreshOffset}
                        />
                    ) : undefined
                }
            >
                {children}
                {loadingMore && (
                    <View style={styles.np_loader}>
                        <Spinner />
                        <Text style={styles.np_loader_text}>Loading...</Text>
                    </View>
                )}
            </Animated.ScrollView>
            {filterConfig && (
                <ActionModal
                    isModalVisible={filterConfig.visible}
                    setIsModalVisible={filterConfig.setVisible}
                    header={filterConfig.title}
                    onCloseModal={() => filterConfig.setVisible(false)}
                >
                    {filterConfig.content}
                </ActionModal>
            )}
        </View>
    );
};

export default ContentLayout;
