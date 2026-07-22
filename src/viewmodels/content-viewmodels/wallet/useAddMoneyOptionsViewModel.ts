import { useEffect, useState } from 'react';
import useScrollHandler from '../../../hooks/useScrollHandler';
// import AddMoneyOnlineIcon from '@svgs/wallet/add-money.svg';
import DepositeIcon from '@svgs/dmt.svg';
import { navigate } from '../../../navigation/navigationService';
import { useGetAllOwnerBank } from '@services/content/wallet/wallet.query';
import { BankAccountResponseType } from '@models/content-models/wallet/wallet.model';
import Clipboard from '@react-native-clipboard/clipboard';

type WalletOption = {
    id: string;
    title: string;
    description: string;
    Icon: React.ElementType;
    onPress: () => void;
    optionClick: () => void;
};

type modalType = 'ONLINE' | 'MANUAL' | 'SELECT_BANK' | 'SHOW_QR';

const useAddMOneyOptionsViewModel = () => {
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

export default useAddMOneyOptionsViewModel;
