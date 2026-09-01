/** React Imports */
import { useEffect, useRef, useState } from 'react';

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
    useAddUserBankAccountMutation,
} from '../../bank-details-screen/api/addBankAccount.query';
import { BANK_ACCOUNTS_QUERY_KEY } from '@features/retailer/shared/api/retailerShared.query';
import { AddBankAccountPayload } from '../../bank-details-screen/model/addBankAccount.model';
import {
    useVerifyBanks,
    useVerifyIfsc,
} from '@features/retailer/tab-screen/wallet-screen/api/wallet.query';

/** Context */
import { useToast } from '@store/toast/toast.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/** View Model */
const getApiErrorMessage = (error: unknown): string | undefined => {
    if (
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof error.message === 'string'
    ) {
        return error.message;
    }

    return undefined;
};

const useAddNewBankAccountViewModel = () => {
    const { scrollY, onScroll } = useAnimatedHeader();
    const scrollRef = useRef<Animated.ScrollView>(null);
    const [isReviewModalVisible, setIsReviewModalVisible] = useState(false);
    const [bankDetails, setBankDetails] =
        useState<AddNewBankAccountFormValue | null>(null);
    const [verifiedCredentials, setVerifiedCredentials] = useState<{
        accountNumber: string;
        ifscCode: string;
    } | null>(null);
    const { userId } = useAuth();
    const { showToast } = useToast();
    const { invalidate } = useInvalidateQueries();
    const { mutate: addBankAccount, isPending } =
        useAddUserBankAccountMutation();

    const { mutateAsync: verifyIfsc, isPending: isIfscVerifying } =
        useVerifyIfsc();
    const { mutateAsync: verifyBank, isPending: isBankVerifying } =
        useVerifyBanks();

    const { control, getValues, handleSubmit, setValue, trigger, watch } =
        useForm<AddNewBankAccountFormValue>({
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

    const accountNumber = watch('bank_account_number');
    const ifscCode = watch('ifsc_code');
    const isBankDetailsVerified = Boolean(verifiedCredentials);
    const isVerifying = isIfscVerifying || isBankVerifying;

    useEffect(() => {
        if (
            verifiedCredentials &&
            (verifiedCredentials.accountNumber !== accountNumber ||
                verifiedCredentials.ifscCode !== ifscCode)
        ) {
            setVerifiedCredentials(null);
            setValue('bank_account_name', '');
            setValue('bank_name', '');
            setValue('bank_branch_name', '');
            setValue('bank_branch_city', '');
            setValue('bank_branch_address', '');
        }
    }, [accountNumber, ifscCode, setValue, verifiedCredentials]);

    const onVerifyBankDetails = async () => {
        const isValid = await trigger(['bank_account_number', 'ifsc_code']);

        if (!isValid) {
            return;
        }

        if (!userId) {
            showToast('error', 'User information is unavailable');
            return;
        }

        const values = getValues();

        try {
            const ifscResponse = await verifyIfsc({
                userId,
                payload: { ifscCode: values.ifsc_code },
            });

            if (!ifscResponse.status || !ifscResponse.data) {
                showToast(
                    'error',
                    ifscResponse.message || 'IFSC verification failed',
                );
                return;
            }

            let bankResponse;
            try {
                bankResponse = await verifyBank({
                    userId,
                    payload: {
                        accountNumber: values.bank_account_number,
                        ifscCode: values.ifsc_code,
                    },
                });
            } catch (error) {
                showToast(
                    'error',
                    getApiErrorMessage(error) ||
                        'Bank account verification failed',
                );
                return;
            }

            if (bankResponse.status?.toUpperCase() !== 'SUCCESS') {
                showToast(
                    'error',
                    bankResponse.message || 'Bank account verification failed',
                );
                return;
            }

            setValue('bank_account_name', bankResponse.accountHolderName, {
                shouldValidate: true,
            });
            setValue('bank_name', ifscResponse.data.bankName, {
                shouldValidate: true,
            });
            setValue('bank_branch_name', ifscResponse.data.branchName, {
                shouldValidate: true,
            });
            setValue('bank_branch_city', ifscResponse.data.branchCity, {
                shouldValidate: true,
            });
            setValue('bank_branch_address', ifscResponse.data.branchAddress, {
                shouldValidate: true,
            });
            setVerifiedCredentials({
                accountNumber: values.bank_account_number,
                ifscCode: values.ifsc_code,
            });
            showToast('success', 'Bank account verified successfully');
        } catch (error) {
            showToast(
                'error',
                getApiErrorMessage(error) || 'IFSC verification failed',
            );
        }
    };

    const onProceed = handleSubmit((data) => {
        setIsReviewModalVisible(true);
        setBankDetails(data);
        console.log('object', data);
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
                    showToast(
                        'error',
                        error?.message ?? 'Something went wrong',
                    );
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
            value: bankDetails?.ifsc_code,
        },
        {
            label: 'Account Holder Name',
            value: bankDetails?.bank_account_name,
        },
        {
            label: 'Bank Name',
            value: bankDetails?.bank_name,
        },
        {
            label: 'Branch Name',
            value: bankDetails?.bank_branch_name,
        },
        {
            label: 'Branch City',
            value: bankDetails?.bank_branch_city,
        },
        {
            label: 'Branch Address',
            value: bankDetails?.bank_branch_address,
        },
    ];

    return {
        scrollY,
        control,
        onScroll,
        onProceed,
        isPending,
        scrollRef,
        isVerifying,
        bankDetails,
        reviewDetails,
        onAddBankAccount,
        onReviewModalClose,
        onVerifyBankDetails,
        isReviewModalVisible,
        isBankDetailsVerified,
        setIsReviewModalVisible,
    };
};

export default useAddNewBankAccountViewModel;
