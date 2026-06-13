import { useState } from 'react';
import useScrollHandler from '../../../hooks/useScrollHandler';
// import AddMoneyOnlineIcon from '@svgs/wallet/add-money.svg';
import DepositeIcon from '@svgs/dmt.svg';
import { navigate } from '../../../navigation/navigationService';

type WalletOption = {
    id: string;
    title: string;
    description: string;
    Icon: React.ElementType;
    onPress: () => void;
    optionClick: () => void;
};

const useAddMOneyOptionsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');
    const [modalHeader, setModalHeader] = useState<string>('');

    const openModal = (type: string, header: string) => {
        setIsModalVisible(true);
        setModalType(type);
        setModalHeader(header ?? '');
    };

    const closeModal = () => {
        setModalType('');
        setIsModalVisible(false);
    };

    const walletOptions: WalletOption[] = [
        // {
        //     id: 'online',
        //     title: 'Add Money Online',
        //     description: 'How it works',
        //     Icon: AddMoneyOnlineIcon,
        //     onPress: () => openModal('online', 'Add Money Online'),
        //     optionClick: () => {
        //         navigate('WalletFundsScreen', {
        //             headerName: 'Add Money',
        //             type: 'ADD_MONEY',
        //         });
        //     },
        // },
        {
            id: 'cash',
            title: 'Deposit Cash & Add to Wallet',
            description: 'How it works',
            Icon: DepositeIcon,
            onPress: () => openModal('deposit', 'Deposit Cash & Add to Wallet'),
            optionClick: () => {
                navigate('DepositCashAddToWalletScreen');
            },
        },
    ];

    return {
        onScroll,
        scrollY,
        scrollRef,
        isModalVisible,
        closeModal,
        modalType,
        setIsModalVisible,
        walletOptions,
        modalHeader,
    };
};

export default useAddMOneyOptionsViewModel;
