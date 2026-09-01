/**React Imports */
import { useState } from 'react';

/**Library */
import { RouteProp, useRoute } from '@react-navigation/native';

/**Local Import */
import { navigate } from '@navigation/navigationService';
import { ContentStackParamList } from '@navigation/navigationTypes';

/**Context */
import { useToast } from '@store/toast/toast.selector';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Icons */
import AddMoneyOnlineIcon from '@svgs/wallet/add-money.svg';
import WithdrawIcon from '@svgs/wallet/withdraw.svg';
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
type WalletOptionsRoute = RouteProp<ContentStackParamList, 'WalletOptionsScreen'>;

const useWalletOptionsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { type: transactionType } = useRoute<WalletOptionsRoute>().params;
    const { showToast } = useToast();
    const isWithdraw = transactionType === 'WITHDRAW';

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
    const showWipToast = () => {
        showToast('info', 'Work in progress');
    };

    const addMoneyOptions: WalletOption[] = [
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

    const withdrawOptions: WalletOption[] = [
        {
            id: 'online',
            title: 'Withdraw Money Online',
            description: 'How to use',
            Icon: WithdrawIcon,
            onPress: showWipToast,
            optionClick: showWipToast,
        },
        {
            id: 'cash',
            title: 'Withdraw Money Offline',
            description: 'How to use',
            Icon: DepositIcon,
            onPress: showWipToast,
            optionClick: () => {
                navigate('WithdrawMoneyOfflineScreen');
            },
        },
    ];

    const walletOptions = isWithdraw ? withdrawOptions : addMoneyOptions;
    const screenTitle = isWithdraw ? 'Withdraw Money' : 'Add Money';
    const sectionTitle = isWithdraw ? 'Withdraw Money Via' : 'Add Money Via';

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
        screenTitle,
        sectionTitle,
    };
};

export default useWalletOptionsViewModel;
