/**React Imports */
import { useCallback, useState } from 'react';

/**Icon */
import MoneyTransferIcon from '@svgs/wallet/money-transfer.svg';
import AddIcon from '@svgs/wallet/add.svg';
import WithdrawIcon from '@svgs/wallet/withdraw.svg';
import SelfTransferIcon from '@svgs/wallet/self-transfer.svg';

/**Local Import */
import { Service } from '../../models/content-models/walletModels';
import { useWallet } from '../../context/wallet-context/WalletContext';

/**Main Export */
const useWalletViewModel = () => {
    const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);

    const handleToggleBalance = useCallback(() => {
        setIsBalanceVisible((prev) => !prev);
    }, []);

    const { walletDetails } = useWallet();

    const services: Service[] = [
        {
            id: 3,
            title: 'Add Money',
            icon: AddIcon,
            size: 20,
            screenName: 'AddMoneyOptionsScreen',
            isWIP: false,
        },
        {
            id: 4,
            title: 'Withdraw',
            icon: WithdrawIcon,
            size: 20,
            // screenName: 'WalletFundsScreen',
            param: {
                headerName: 'Withdraw',
                type: 'WITHDRAW',
            },
            isWIP: true,
        },
        {
            id: 1,
            title: 'Self Transfer',
            icon: SelfTransferIcon,
            size: 19,
            isWIP: true,
        },
        {
            id: 2,
            title: 'Money Transfer',
            icon: MoneyTransferIcon,
            size: 20,
            isWIP: true,
        },
    ];

    return {
        isBalanceVisible,
        handleToggleBalance,
        services,
        walletDetails,
    };
};

export default useWalletViewModel;
