import { NativeScrollEvent } from 'react-native';

type InfiniteScrollProps = {
    nativeEvent: NativeScrollEvent;
    hasNextPage?: boolean;
    loadingMore?: boolean;
    onLoadMore?: () => void;
    threshold?: number;
};

export const handleInfiniteScroll = ({
    nativeEvent,
    hasNextPage = false,
    loadingMore = false,
    onLoadMore,
    threshold = 100,
}: InfiniteScrollProps) => {
    const { layoutMeasurement, contentOffset, contentSize } = nativeEvent;

    const reachedBottom =
        layoutMeasurement.height + contentOffset.y >=
        contentSize.height - threshold;

    if (reachedBottom && hasNextPage && !loadingMore) {
        onLoadMore?.();
    }
};
