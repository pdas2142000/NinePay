/**React Imports */
import { useEffect, useState } from 'react';

/**Library */
import Clipboard from '@react-native-clipboard/clipboard';

/**Local Import */
import { navigate } from '@navigation/navigationService';
import { useGetAllOwnerBank } from '@features/retailer/tab-screen/wallet-screen/api/wallet.query';
import { BankAccountResponseType } from '@features/retailer/tab-screen/wallet-screen/model/wallet.model';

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

type modalType =
    | 'ONLINE'
    | 'MANUAL'
    | 'SELECT_BANK'
    | 'SHOW_QR'
    | 'NINEPAY_BANK';

const useAddMoneyOptionsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<modalType | null>(null);
    const [modalHeader, setModalHeader] = useState<string>('');
    const [selectAccountDetails, setSelectAccountDetails] =
        useState<BankAccountResponseType | null>(null);

    /**
     * Server api call
     */
    const { data: AllOwnerBank, isLoading: isAllOwnerBankLoading } =
        useGetAllOwnerBank();

    /**
     * check primary bank and store in state
     */
    useEffect(() => {
        if (AllOwnerBank?.length) {
            const primaryBank = AllOwnerBank.find((bank) => bank.isPrimary);

            setSelectAccountDetails(primaryBank ?? AllOwnerBank[0]);
        }
    }, [AllOwnerBank]);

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
                navigate('DepositCashAddToWalletScreen');
            },
        },
    ];

    /**
     * copy text
     */

    const handleCopy = (text: string) => {
        Clipboard.setString(text);
    };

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
        AllOwnerBank,
        isAllOwnerBankLoading,
        openModal,
        setSelectAccountDetails,
        selectAccountDetails,
        handleCopy,
    };
};

export default useAddMoneyOptionsViewModel;
