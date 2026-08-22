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
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**List data */
    const serviceHistory: HistoryServiceItem[] = [
        {
            id: 1,
            title: 'AEPS History',
            subText: 'View your AEPS transaction history.',
            Icon: AepsIcon,
            action: () => navigate('WorkInProgress'),
            size: 20,
        },
        {
            id: 2,
            title: 'DMT History',
            subText: 'View your DMT transaction history.',
            Icon: DmtIcon,
            action: () => navigate('WorkInProgress'),
            size: 20,
        },
        {
            id: 3,
            title: 'Bill Payments History',
            subText: 'View your bill payment history.',
            imageSource: require('@images/bharat-connect/BC_small.png'),
            action: () => navigate('WorkInProgress'),
            size: 24,
        },
    ];

    return {
        scrollY,
        onScroll,
        scrollRef,
        serviceHistory,
    };
};

export default useHistoryScreenViewModel;
