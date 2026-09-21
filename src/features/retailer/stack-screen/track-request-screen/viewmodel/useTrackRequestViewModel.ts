/**Local Import */
import { ServiceRequestType } from '../model/trackRequest.model';
import { navigate } from '@navigation/navigationService';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Icons */
import SupportIcon from '@svgs/user-headset.svg';
import WithdrawalIcon from '@svgs/wallet/withdraw.svg';
import RechargeIcon from '@svgs/wallet/add-money.svg';
import BankIcon from '@svgs/dmt.svg';
import CmsIcon from '@svgs/cms.svg';
import { useAuth } from '@store/auth-session/authSession.selector';

const useTrackRequestViewModel = () => {
    /**Hook */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const {} = useAuth()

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
                    type: 'SUPPORT',
                }),
            size: 18,
        },
        {
            id: 2,
            title: 'Recharge Request',
            subText: 'Track recharge status and history.',
            Icon: RechargeIcon,
            action: () =>
                navigate('TrackRequestSingleScreen', {
                    header: 'Recharge Request',
                    type: 'RECHARGE',
                }),
            size: 18,
        },
        {
            id: 3,
            title: 'Withdrawal Request',
            subText: 'Track withdrawal status and updates.',
            Icon: WithdrawalIcon,
            action: () =>
                navigate('TrackRequestSingleScreen', {
                    header: 'Withdrawal Request',
                    type: 'WITHDRAWAL',
                }),
            size: 19,
        },
        {
            id: 4,
            title: 'Bank Requests',
            subText: 'Track your bank requests and status.',
            Icon: BankIcon,

            action: () =>
                navigate('TrackRequestSingleScreen', {
                    header: 'Bank Requests',
                    type: 'BANK_REQUEST',
                }),
            size: 18,
        },
        {
            id: 5,
            title: 'Payment Request',
            subText: 'Make secure payments using CMS.',
            Icon: CmsIcon,

            action: () =>
            navigate('TrackRequestSingleScreen', {
                    header: 'Payment Request',
                    type: 'PAYMENT_REQUEST',
                }),
            size: 21,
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
