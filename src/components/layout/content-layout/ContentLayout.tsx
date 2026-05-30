import {
    NativeScrollEvent,
    NativeSyntheticEvent,
    RefreshControl,
    StyleProp,
    View,
    ViewStyle,
} from 'react-native';
import React, { RefObject } from 'react';
import { ContentLayoutStyles as styles } from './styles';
import Animated, { SharedValue, useSharedValue } from 'react-native-reanimated';
import HomeHeader from '../../../views/content/tab-screen/home-screen/home-header/HomeHeader';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/component/ScrollView';
import Header from '../../header/Header';
import { colors } from '../../../theme';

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
    headerBottomContent?: React.ReactNode;
}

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
    headerBottomContent,
}) => {
    const defaultScrollY = useSharedValue(0);
    return (
        <View style={[styles.np_container, containerStyle]}>
            {isHomeHeader ? (
                <Animated.View
                    style={[styles.np_header_container, homeHeaderAnimStyle]}
                >
                    <HomeHeader scrollY={scrollY ?? defaultScrollY} />
                </Animated.View>
            ) : (
                <Header
                    {...{
                        title: screenName,
                        isScreenBack,
                        screenHeaderScrollValue: scrollY ?? defaultScrollY,
                        bottomContent: headerBottomContent,
                    }}
                >
                    {headerChildren}
                </Header>
            )}
            <Animated.ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                scrollEventThrottle={16}
                onScroll={onScroll}
                style={scrollStyle}
                contentContainerStyle={[styles.np_scroll_content, contentStyle]}
                keyboardShouldPersistTaps="always"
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
                        />
                    ) : undefined
                }
            >
                {children}
            </Animated.ScrollView>
        </View>
    );
};

export default ContentLayout;
