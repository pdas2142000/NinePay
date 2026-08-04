/** React Imports */

/** Local Imports */
import { ServiceRequestType } from '@screens/content/stack-screen/track-request-screen/model/trackRequest.model';
import useScrollHandler from '../../../hooks/useScrollHandler';

/**Icons */
import AepsIcon from '@svgs/aeps.svg';
import DmtIcon from '@svgs/dmt.svg';
import { navigate } from '../../../navigation/navigationService';

const useHistoryScreenViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**List data */
    const serviceHistory: ServiceRequestType[] = [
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
    ];

    return {
        scrollY,
        onScroll,
        scrollRef,
        serviceHistory,
    };
};

export default useHistoryScreenViewModel;
