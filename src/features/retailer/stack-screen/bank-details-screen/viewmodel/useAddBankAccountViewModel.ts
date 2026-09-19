/** React Imports */
import { useCallback, useRef, useState } from 'react';

/** Hooks */
import {
    usePullToRefresh,
    useAnimatedHeader,
    useInvalidateQueries,
} from '@hooks';

/** Libraries */
import Animated from 'react-native-reanimated';

/** Context & Store */
import { useToast } from '@store/toast/toast.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/** Local Imports */
import { navigate } from '@navigation/navigationService';
import { BankAccountItem } from '../model/addBankAccount.model';
import {
    useDeleteUserBankAccountMutation,
    useSetPrimaryBankAccountMutation,
} from '../api/addBankAccount.query';
import {
    BANK_ACCOUNTS_QUERY_KEY,
    useUserBankAccountsQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import { useWalletAccessStore } from '@store/wallet/walletAccess.store';

/** Main Export */
const useAddBankAccountViewModel = () => {
    const { userId } = useAuth();
    const { showToast } = useToast();
    const { invalidate } = useInvalidateQueries();
    const scrollRef = useRef<Animated.ScrollView>(null);
    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();

    const [expandedBankId, setExpandedBankId] = useState<string | null>(null);
    const [isRemoveModalVisible, setIsRemoveModalVisible] = useState(false);
    const [selectedBank, setSelectedBank] = useState<BankAccountItem | null>(
        null,
    );
    const { mutate: deleteBankAccount, isPending: isRemovingBank } =
        useDeleteUserBankAccountMutation();
    const { mutate: setPrimaryBankAccount, isPending: isSettingPrimary } =
        useSetPrimaryBankAccountMutation();
    const checkWalletAccess = useWalletAccessStore(
        (state) => state.checkWalletAccess,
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
        if (!checkWalletAccess()) return;
        navigate('AddNewBankAccountScreen');
    }, [checkWalletAccess]);

    const onToggleBankDetails = useCallback((bankDetailsId: string) => {
        setExpandedBankId((current) =>
            current === bankDetailsId ? null : bankDetailsId,
        );
    }, []);

    const onTogglePrimary = useCallback(
        (bankDetailsId: string, value: boolean) => {
            if (!value || !userId || isSettingPrimary) {
                return;
            }

            setPrimaryBankAccount(
                { userId, bankDetailsId },
                {

                    onSuccess: async () => {
                        await invalidate([BANK_ACCOUNTS_QUERY_KEY, userId]);
                        showToast(
                            'success',
                            'Primary bank account updated successfully',
                        );
                    },
                    onError: (error) => {
                        showToast(
                            'error',
                            error?.message ?? 'Unable to set primary account',
                        );
                    },
                },
            );
        },
        [
            invalidate,
            isSettingPrimary,
            setPrimaryBankAccount,
            showToast,
            userId,
        ],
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
        if (!selectedBank || !userId) {
            return;
        }

        deleteBankAccount(
            {
                userId,
                bankDetailsId: selectedBank.bankDetailsId,
            },
            {
                onSuccess: async () => {
                    await invalidate([BANK_ACCOUNTS_QUERY_KEY, userId]);
                    showToast('success', 'Bank account removed successfully');
                    onRemoveModalClose();
                },
                onError: (error) => {
                    showToast(
                        'error',
                        error?.message ?? 'Something went wrong',
                    );
                },
            },
        );
    }, [
        deleteBankAccount,
        invalidate,
        onRemoveModalClose,
        selectedBank,
        showToast,
        userId,
    ]);

    return {
        scrollY,
        isError,
        isEmpty,
        onScroll,
        bankList,
        scrollRef,
        isLoading,
        onRefresh,
        refreshing,
        selectedBank,
        onAddBankPress,
        isRemovingBank,
        expandedBankId,
        onTogglePrimary,
        isSettingPrimary,
        onRemoveBankPress,
        onRemoveModalClose,
        onToggleBankDetails,
        onRemoveBankConfirm,
        headerAnimatedStyle,
        isRemoveModalVisible,
        setIsRemoveModalVisible,
    };
};

export default useAddBankAccountViewModel;
