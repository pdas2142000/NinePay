/** React Imports */
import { useRef, useState } from 'react';

/** Hooks */
import { useAnimatedHeader, useInvalidateQueries } from '@hooks';

/** Libraries */
import { useForm } from 'react-hook-form';
import Animated from 'react-native-reanimated';
import { yupResolver } from '@hookform/resolvers/yup';

/** Local Imports */
import { goBack } from '@navigation/navigationService';
import { AddNewBankAccountSchema } from '../schema/addNewBankAccount.schema';
import { AddNewBankAccountFormValue } from '../model/addNewBankAccount.model';
import {
    BANK_ACCOUNTS_QUERY_KEY, useAddUserBankAccountMutation,
} from '../../add-bank-account-screen/api/addBankAccount.query';
import { AddBankAccountPayload } from '../../add-bank-account-screen/model/addBankAccount.model';

/** Context */
import { useToast } from '@store/toast/toast.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/** View Model */
const useAddNewBankAccountViewModel = () => {

    const { scrollY, onScroll } = useAnimatedHeader();
    const scrollRef = useRef<Animated.ScrollView>(null);
    const [isReviewModalVisible, setIsReviewModalVisible] = useState(false);
    const [bankDetails, setBankDetails] =
        useState<AddNewBankAccountFormValue | null>(null);
    const { userId } = useAuth();
    const { showToast } = useToast();
    const { invalidate } = useInvalidateQueries();
    const { mutate: addBankAccount, isPending } =
        useAddUserBankAccountMutation();

    const { control, handleSubmit } = useForm<AddNewBankAccountFormValue>({
        resolver: yupResolver(AddNewBankAccountSchema),
        mode: 'onChange',
        defaultValues: {
            bank_account_number: '',
            ifsc_code: '',
            bank_account_name: '',
            bank_name: '',
            bank_branch_name: '',
            bank_branch_city: '',
            bank_branch_address: '',
        },
    });

    const onProceed = handleSubmit((data) => {
        setBankDetails(data);
        setIsReviewModalVisible(true);
    });

    const onReviewModalClose = () => {
        setIsReviewModalVisible(false);
    };

    const onAddBankAccount = () => {
        if (!bankDetails || !userId) {
            return;
        }

        const payload: AddBankAccountPayload = {
            accountHolderName: bankDetails.bank_account_name,
            bankName: bankDetails.bank_name,
            accountNumber: bankDetails.bank_account_number,
            ifscCode: bankDetails.ifsc_code,
            branchName: bankDetails.bank_branch_name,
            branchCity: bankDetails.bank_branch_city,
            branchAddress: bankDetails.bank_branch_address,
        };

        addBankAccount(
            { userId, payload },
            {
                onSuccess: async () => {
                    await invalidate([BANK_ACCOUNTS_QUERY_KEY, userId]);
                    setIsReviewModalVisible(false);
                    showToast('success', 'Bank account added successfully');
                    goBack();
                },
                onError: (error) => {
                    showToast('error', error?.message ?? 'Something went wrong');
                },
            },
        );
    };

    const reviewDetails = [
        {
            label: 'Bank Account Number',
            value: bankDetails?.bank_account_number,
        },
        {
            label: 'IFSC Code',
            value: bankDetails?.ifsc_code
        },
        {
            label: 'Account Holder Name',
            value: bankDetails?.bank_account_name
        },
        {
            label: 'Bank Name',
            value: bankDetails?.bank_name
        },
        {
            label: 'Branch Name',
            value: bankDetails?.bank_branch_name
        },
        {
            label: 'Branch City',
            value: bankDetails?.bank_branch_city
        },
        {
            label: 'Branch Address',
            value: bankDetails?.bank_branch_address
        },
    ];

    return {
        scrollY,
        control,
        onScroll,
        onProceed,
        isPending,
        scrollRef,
        bankDetails,
        reviewDetails,
        onAddBankAccount,
        onReviewModalClose,
        isReviewModalVisible,
        setIsReviewModalVisible,
    };
};

export default useAddNewBankAccountViewModel;