/**React Imports */
import { useCallback, useMemo, useState } from 'react';

/** Local Imports */
import { ServiceRequestType } from '@features/retailer/stack-screen/track-request-screen/model/trackRequest.model';
import { navigate } from '@navigation/navigationService';
import { bbpsServiceHistory } from '../helper';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Icons */
import AepsIcon from '@svgs/aeps.svg';
import DmtIcon from '@svgs/dmt.svg';
import ServiceIcon from '@svgs/service.svg';
import BCIcon from '@images/bharat-connect/bc_small.svg';

export type HistoryServiceItem = Omit<ServiceRequestType, 'Icon'> & {
    Icon?: ServiceRequestType['Icon'];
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
                    navigate('HistoryDetailsScreen', {
                        historyType: 'AEPS',
                        screenName: 'AEPS History',
                    }),
                size: 20,
            },
            {
                id: 2,
                title: 'DMT History',
                subText: 'View your DMT transaction history.',
                Icon: DmtIcon,
                action: () =>
                    navigate('HistoryDetailsScreen', {
                        historyType: 'DMT',
                        screenName: 'DMT History',
                    }),
                size: 20,
            },
            {
                id: 3,
                title: 'Bill Payments History',
                subText: 'View your bill payment history.',
                Icon: BCIcon,
                action: () =>
                    navigate('HistoryDetailsScreen', {
                        historyType: 'BBPS',
                        historyData: bbpsServiceHistory,
                        screenName: 'Bill Payments History',
                    }),
                size: 30,
            },
            {
                id: 4,
                title: 'Service History',
                Icon: ServiceIcon,
                subText: 'View your recharge transaction history.',
                size: 20,
                action: () =>
                    navigate('HistoryDetailsScreen', {
                        historyType: 'RECHARGE',
                        screenName: 'Service History',
                    }),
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
