/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Types */
import type { DetailsHistoryScreenParams } from '../model/detailsHistory.model';

type DetailsHistoryRoute = RouteProp<
    { DetailsHistoryScreen: DetailsHistoryScreenParams },
    'DetailsHistoryScreen'
>;

/**
 * Owns route-derived content and scrolling state for DetailsHistoryScreen so
 * the view remains responsible only for rendering.
 */
const useDetailsHistoryViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { historyType, title, description } =
        useRoute<DetailsHistoryRoute>().params;

    return {
        scrollY,
        onScroll,
        scrollRef,
        screenTitle: title,
        sectionTitle: `${historyType} Transactions`,
        sectionSubtitle: 'Your latest service activity',
        description,
        emptyMessage: 'Your transaction records will appear here.',
    };
};

export default useDetailsHistoryViewModel;
