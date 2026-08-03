/**Hook */
import useScrollHandler from '@hooks/useScrollHandler';

/**Icon */
import SupportIcon from '@svgs/support.svg';
import WithdrawalIcon from '@svgs/wallet/withdraw.svg';
import RechargeIcon from '@svgs/wallet/add-money.svg';
import { ServiceRequestType } from '../model/trackRequest.model';
import { navigate } from '../../../../../navigation/navigationService';

const useTrackRequestViewModel = () => {
    /**Hook */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**List data */
    const serviceRequests: ServiceRequestType[] = [
        {
            id: 1,
            title: 'Support Request',
            subText: 'Check your support tickets and updates.',
            Icon: SupportIcon,
            action: () =>
                navigate('TrackRequestSingleScreen', {
                    header: 'Support Request',
                }),
        },
        {
            id: 2,
            title: 'Recharge Request',
            subText: 'Track recharge status and history.',
            Icon: RechargeIcon,
            action: () =>
                navigate('TrackRequestSingleScreen', {
                    header: 'Recharge Request',
                }),
        },
        {
            id: 3,
            title: 'Withdrawal Request',
            subText: 'Track withdrawal status and updates.',
            Icon: WithdrawalIcon,
            action: () =>
                navigate('TrackRequestSingleScreen', {
                    header: 'Withdrawal Request',
                }),
        },
    ];

    return {
        scrollY,
        onScroll,
        scrollRef,
        serviceRequests,
    };
};

export default useTrackRequestViewModel;
