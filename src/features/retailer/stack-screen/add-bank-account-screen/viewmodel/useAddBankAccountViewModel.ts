/** React Imports */
import { useCallback, useRef, useState } from 'react';

/** Hooks */
import { useAnimatedHeader, usePullToRefresh } from '@hooks';

/** Context & Store */
import { useAuth } from '@store/auth-session/authSession.selector';

/** Local Imports */
import { useUserBankAccountsQuery } from '../api/addBankAccount.query';
import { BankAccountItem } from '../model/addBankAccount.model';

/** Libraries */
import Animated from 'react-native-reanimated';

/**
 * Owns bank account listing, pull-to-refresh, loading states, and add bank interactions.
 */
const useAddBankAccountViewModel = () => {
    const { userId } = useAuth();
    const scrollRef = useRef<Animated.ScrollView>(null);
    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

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
        setIsAddModalOpen(true);
    }, []);

    const onAddModalClose = useCallback(() => {
        setIsAddModalOpen(false);
    }, []);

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
        isAddModalOpen,
        onAddBankPress,
        onAddModalClose,
    };
};

export default useAddBankAccountViewModel;
