/**React Imports */
import { useCallback, useMemo, useState } from 'react';

/** Local Imports */
import { ServiceRequestType } from '@features/retailer/stack-screen/track-request-screen/model/trackRequest.model';
import { navigate } from '@navigation/navigationService';

/**Types */
import type { ImageSourcePropType } from 'react-native';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Icons */
import AepsIcon from '@svgs/aeps.svg';
import DmtIcon from '@svgs/dmt.svg';

export type HistoryServiceItem = Omit<ServiceRequestType, 'Icon'> & {
    Icon?: ServiceRequestType['Icon'];
    imageSource?: ImageSourcePropType;
};

const useHistoryScreenViewModel = () => {
    const [searchText, setSearchText] = useState('');
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**List data */
    const serviceHistory: HistoryServiceItem[] = useMemo(
        () => [
            {
                id: 1,
                title: 'AEPS History',
                subText: 'View your AEPS transaction history.',
                Icon: AepsIcon,
                action: () =>
                    navigate('DetailsHistoryScreen', {
                        historyType: 'AEPS',
                        title: 'AEPS History',
                        description: 'View your AEPS transaction history.',
                    }),
                size: 20,
            },
            {
                id: 2,
                title: 'DMT History',
                subText: 'View your DMT transaction history.',
                Icon: DmtIcon,
                action: () =>
                    navigate('DetailsHistoryScreen', {
                        historyType: 'DMT',
                        title: 'DMT History',
                        description: 'View your DMT transaction history.',
                    }),
                size: 20,
            },
            {
                id: 3,
                title: 'Bill Payments History',
                subText: 'View your bill payment history.',
                imageSource: require('@images/bharat-connect/BC_small.png'),
                action: () =>
                    navigate('DetailsHistoryScreen', {
                        historyType: 'BBPS',
                        title: 'Bill Payments History',
                        description: 'View your bill payment history.',
                    }),
                size: 24,
            },
        ],
        [],
    );

    const filteredServiceHistory = useMemo(() => {
        const normalizedSearch = searchText.trim().toLowerCase();

        if (!normalizedSearch) return serviceHistory;

        return serviceHistory.filter((item) =>
            [item.title, item.subText].some((value) =>
                value?.toLowerCase().includes(normalizedSearch),
            ),
        );
    }, [serviceHistory, searchText]);

    const clearSearch = useCallback(() => setSearchText(''), []);

    return {
        scrollY,
        onScroll,
        scrollRef,
        serviceHistory: filteredServiceHistory,
        searchText,
        setSearchText,
        clearSearch,
    };
};

export default useHistoryScreenViewModel;
