/**React Imports */
import { useState } from 'react';

/**Library */
/**Local Import */
import { navigate } from '@navigation/navigationService';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Icons */
import AddMoneyOnlineIcon from '@svgs/wallet/add-money.svg';
import DepositIcon from '@svgs/dmt.svg';

type WalletOption = {
    id: string;
    title: string;
    description: string;
    Icon: React.ElementType;
    onPress: () => void;
    optionClick: () => void;
};

type modalType = 'ONLINE' | 'MANUAL';

const useAddMoneyOptionsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<modalType | null>(null);
    const [modalHeader, setModalHeader] = useState<string>('');

    /**
     * open modal
     * @param type based on type show modal content
     * @param header modal header
     */
    const openModal = (type: modalType | null, header: string) => {
        setIsModalVisible(true);
        setModalType(type);
        setModalHeader(header ?? '');
    };

    /**
     * close modal
     */
    const closeModal = () => {
        setModalType(null);
        setIsModalVisible(false);
    };

    /**
     * wallet options list
     */
    const walletOptions: WalletOption[] = [
        {
            id: 'online',
            title: 'Add Money Online',
            description: 'How to use',
            Icon: AddMoneyOnlineIcon,
            onPress: () => openModal('ONLINE', 'Add Money Online'),
            optionClick: () => {
                navigate('AddMoneyOnline');
            },
        },
        {
            id: 'cash',
            title: 'Add Money Offline',
            description: 'How to use',
            Icon: DepositIcon,
            onPress: () => openModal('MANUAL', 'Deposit Cash & Add to Wallet'),
            optionClick: () => {
                navigate('AddMoneyOfflineScreen');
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

export default useAddMoneyOptionsViewModel;
