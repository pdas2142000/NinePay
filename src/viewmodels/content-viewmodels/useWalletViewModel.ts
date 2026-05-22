import { useCallback, useState } from 'react';
import AepsIcon from '@svgs/aeps.svg';
import DmtIcon from '@svgs/dmt.svg';
import AddIcon from '@svgs/add.svg';
import TransferIcon from '@svgs/transfer.svg';
import { Service } from '../../models/content-models/walletModels';

const useWalletViewModel = () => {
    const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);

    const handleToggleBalance = useCallback(() => {
        setIsBalanceVisible((prev) => !prev);
    }, []);

    const services: Service[] = [
        {
            id: 3,
            title: 'Add',
            icon: AddIcon,
            size: 21,
        },
        {
            id: 4,
            title: 'Transfer',
            icon: TransferIcon,
            size: 19,
        },
        {
            id: 1,
            title: 'AEPS',
            icon: AepsIcon,
            size: 20,
        },
        {
            id: 2,
            title: 'DMT',
            icon: DmtIcon,
            size: 19,
        },
    ];

    return {
        isBalanceVisible,
        handleToggleBalance,
        services,
    };
};

export default useWalletViewModel;
