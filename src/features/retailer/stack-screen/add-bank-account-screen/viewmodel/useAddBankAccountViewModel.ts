/** React Imports */
import { useCallback, useRef, useState } from 'react';

/** Hooks */
import { useAnimatedHeader, usePullToRefresh } from '@hooks';

/** Context & Store */
import { useAuth } from '@store/auth-session/authSession.selector';

/** Local Imports */
import { navigate } from '@navigation/navigationService';
import { BankAccountItem } from '../model/addBankAccount.model';
import { useUserBankAccountsQuery } from '../api/addBankAccount.query';

/** Libraries */
import Animated from 'react-native-reanimated';


/** Main Export */
const useAddBankAccountViewModel = () => {
    
    const { userId } = useAuth();
    const scrollRef = useRef<Animated.ScrollView>(null);
    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();
    const [expandedBankId, setExpandedBankId] = useState<string | null>(null);
    const [primarySelections, setPrimarySelections] = useState<
        Record<string, boolean>
    >({});
    const [isRemoveModalVisible, setIsRemoveModalVisible] = useState(false);
    const [selectedBank, setSelectedBank] = useState<BankAccountItem | null>(
        null,
    );

    /** Query to fetch bank accounts */
    const {
        data: bankResponse,
        isLoading,
        isError,
        refetch,
    } = useUserBankAccountsQuery(userId);

    /** Pull-to-refresh handler */
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const bankList: BankAccountItem[] = bankResponse?.banks ?? [];
    const isEmpty = !isLoading && !isError && bankList.length === 0;

    /** Add bank press handler */
    const onAddBankPress = useCallback(() => {
        navigate('AddNewBankAccountScreen');
    }, []);

    const onToggleBankDetails = useCallback((bankDetailsId: string) => {
        setExpandedBankId((current) =>
            current === bankDetailsId ? null : bankDetailsId,
        );
    }, []);

    const onTogglePrimary = useCallback(
        (bankDetailsId: string, value: boolean) => {
            setPrimarySelections((current) => ({
                ...current,
                [bankDetailsId]: value,
            }));
        },
        [],
    );

    const onRemoveBankPress = useCallback((bank: BankAccountItem) => {
        setSelectedBank(bank);
        setIsRemoveModalVisible(true);
    }, []);

    const onRemoveModalClose = useCallback(() => {
        setIsRemoveModalVisible(false);
        setSelectedBank(null);
    }, []);

    const onRemoveBankConfirm = useCallback(() => {
        console.log('Remove bank account:', selectedBank);
        onRemoveModalClose();
    }, [onRemoveModalClose, selectedBank]);

    return {
        scrollY,
        onScroll,
        headerAnimatedStyle,
        scrollRef,
        bankList,
        isLoading,
        isError,
        isEmpty,
        refreshing,
        onRefresh,
        onAddBankPress,
        expandedBankId,
        primarySelections,
        isRemoveModalVisible,
        setIsRemoveModalVisible,
        selectedBank,
        onToggleBankDetails,
        onTogglePrimary,
        onRemoveBankPress,
        onRemoveModalClose,
        onRemoveBankConfirm,
    };
};

export default useAddBankAccountViewModel;
