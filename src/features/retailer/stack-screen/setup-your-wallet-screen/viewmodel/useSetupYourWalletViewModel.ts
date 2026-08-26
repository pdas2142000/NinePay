/**React Imports */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useFocusEffect } from '@react-navigation/native';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/component/ScrollView';

/**Local Import */
import { SetupYourWalletSchema } from '../schema/setup-your-wallet.schema';
import {
    ReviewWalletItem,
    SetupYourWalletFormValue,
    WalletSetupRequestPayload,
} from '../model/setupYourWallet.model';
import {
    getCurrentLocation,
    requestLocationPermission,
} from '@core/media/location.service';
import {
    useSetUpWalletMutation,
    useVerifyGstMutation,
} from '../api/setupYourWallet.query';

/**Context */
import { useAuthStore } from '@store/auth/auth.store';
import { useToast } from '@store/toast/toast.selector';
import { useWallet } from '@store/wallet/wallet.selector';
import { useAuthActions } from '@store/auth/auth.selector';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useBiometric } from '@store/biometric/biometric.selector';

/**Hooks */
import { useScrollHandler } from '@hooks';

const useSetupYourWalletViewModel = () => {
    const [showWalletModal, setShowWalletModal] = useState<boolean>(false);
    const [walletData, setWalletData] = useState<ReviewWalletItem[]>();
    const [isWalletFormFill, setIsWalletFormFill] = useState<boolean>(false);
    const [GetLocation, setGetLocation] = useState<{
        latitude: number;
        longitude: number;
    }>();
    const [currentAddress, setCurrentAddress] = useState<string>('');
    const [isAddressLoading, setIsAddressLoading] = useState<boolean>(false);
    const [isActive, setIsActive] = useState<boolean>(false);
    const [isGstModal, setIsGstModal] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string | null>(null);
    const { userId } = useAuth();
    const { showToast } = useToast();
    const { walletDetails } = useWallet();
    const { setSkipAppLock } = useBiometric();
    const { setGst } = useAuthActions();
    const bankAccount = useAuthStore((state) => state.formData.bank_account);
    const verifiedGst = useAuthStore((state) => state.formData.gst);
    const isBankVerified = bankAccount?.status.toUpperCase() === 'SUCCESS';
    const [WalletSubmissionId, setWalletSubmissionId] = useState<string>(
        walletDetails?.walletSubmissionId ?? '',
    );

    useFocusEffect(
        useCallback(() => {
            if (
                walletDetails?.walletUserStatus === 'DETAILS_SUBMITTED' &&
                walletDetails?.walletSubmissionId
            )
                setIsWalletFormFill(true);
        }, [walletDetails]),
    );

    /**
     * This function is used to set up the wallet.
     */
    const { mutate: setUpWalletMutate, isPending } = useSetUpWalletMutation();
    const { mutate: verifyGstMutate, isPending: isGstVerificationPending } =
        useVerifyGstMutation();

    /**
     * This function is used to get the scroll position of the screen.
     */
    const { scrollY, onScroll } = useScrollHandler();

    /**
     * This function is used to get the reference of the scroll view.
     */
    const scrollRef = useRef<AnimatedScrollView | null>(null);

    /**
     * This function is used to get the form data from the form.
     * @returns
     */
    const { control, handleSubmit, watch, setValue, getValues, trigger } =
        useForm<SetupYourWalletFormValue>({
            resolver: yupResolver(SetupYourWalletSchema),
            mode: 'onChange', // form validation
            context: {
                isActive, // context data
            },
        });

    /**
     * This function is used to get the value of the gstin field from the form.
     */
    const gstin = watch('gstin');
    const normalizedGstin = gstin?.trim().toUpperCase() ?? '';
    const isGstVerified =
        verifiedGst?.status.toUpperCase() === 'SUCCESS' &&
        verifiedGst?.gstinStatus.toUpperCase() === 'ACTIVE' &&
        verifiedGst?.gstin.toUpperCase() === normalizedGstin;

    const handleGstVerify = async () => {
        if (isGstVerificationPending) {
            return;
        }

        const isValidGst = await trigger('gstin');
        if (!isValidGst) {
            return;
        }

        const gstNumber = getValues('gstin')?.trim().toUpperCase();
        if (!gstNumber || !userId) {
            return;
        }

        verifyGstMutate(
            { gstin: gstNumber, userId },
            {
                onSuccess: (response) => {
                    const isVerified =
                        response.status.toUpperCase() === 'SUCCESS' &&
                        response.gstinStatus.toUpperCase() === 'ACTIVE';

                    if (!isVerified) {
                        setGst(null);
                        showToast(
                            'error',
                            response.message || 'GST verification failed',
                        );
                        return;
                    }

                    setValue('gstin', gstNumber, { shouldValidate: true });
                    setGst({ ...response, gstin: gstNumber });
                    showToast('success', 'GSTIN verified successfully');
                },
                onError: (error) => {
                    setGst(null);
                    showToast(
                        'error',
                        error.message || 'GST verification failed',
                    );
                },
            },
        );
    };

    const handleGstToggle = (value: boolean) => {
        setIsActive(value);

        if (!value) {
            setGst(null);
            setValue('gstin', null, { shouldValidate: true });
        }
    };

    const handleOpenGstModal = async () => {
        const areDetailsValid = await trigger([
            'business_name',
            'business_address',
            'trade_license_number',
            'district',
            'state',
            'city',
            'pincode',
            'bank_account_number',
            'bank_name',
            'ifsc_code',
            'bank_branch_name',
            'bank_branch_city',
            'bank_branch_address',
            'bank_account_name',
        ]);

        if (areDetailsValid) {
            setIsGstModal(true);
        }
    };

    /**
     * This function is used to scroll to the top of the screen when the wallet form is filled.
     */
    useEffect(() => {
        scrollRef.current?.scrollTo({
            y: 0,
            animated: false,
        });
    }, [isWalletFormFill]);

    /**
     * This function is used to format the form data into a format suitable for review in the modal.
     * @param data
     * @returns
     */
    const ReviewWalletData = (data: SetupYourWalletFormValue) => [
        {
            label: 'Business Name',
            value: data?.business_name || '---',
        },
        {
            label: 'Business Address',
            value: data?.business_address || '---',
        },
        {
            label: 'Trade License Number',
            value: data?.trade_license_number || '---',
        },
        ...(data?.gstin
            ? [
                  {
                      label: 'GSTIN',
                      value: data.gstin,
                  },
              ]
            : []),
        {
            label: 'Pincode',
            value: data?.pincode || '---',
        },
        {
            label: 'District',
            value: data?.district || '---',
        },
        {
            label: 'State',
            value: data?.state || '---',
        },
        {
            label: 'City',
            value: data?.city || '---',
        },
        {
            label: 'Bank Name',
            value: data?.bank_name || '---',
        },
        {
            label: 'Bank Account Name',
            value: data?.bank_account_name || '---',
        },
        {
            label: 'Bank Account Number',
            value: data?.bank_account_number || '---',
        },
        {
            label: 'IFSC Code',
            value: data?.ifsc_code || '---',
        },
        {
            label: 'Bank Branch Name',
            value: data?.bank_branch_name || '---',
        },
        {
            label: 'Bank Branch City',
            value: data?.bank_branch_city || '---',
        },
        {
            label: 'Bank Branch Address',
            value: data?.bank_branch_address || '---',
        },
        {
            label: 'Shop Address',
            value: currentAddress,
        },
    ];

    /**
     * This function is used to close the wallet review modal.
     */
    const onWalletModalClose = () => {
        setShowWalletModal(false);
    };

    /**
     * This function is used to open the wallet review modal with the formatted data.
     * @param data
     */
    const openModal = (
        data?: SetupYourWalletFormValue | null,
        type?: string,
    ) => {
        const nextModalType = type ?? 'WALLET_PREVIEW';

        // BANK_VERIFY is opened directly from the banner, so form data is not
        // available in that flow. Only the preview modal needs form data.
        if (data) {
            setWalletData(ReviewWalletData(data));
        }
        setIsGstModal(false);
        setModalType(nextModalType);

        /**
         * This timeout is used to wait for the modal to open before scrolling to the top of the screen.
         */
        setTimeout(() => {
            setShowWalletModal(true);
        }, 200);
    };

    /**
     * This function is used to handle the final submission of the wallet setup form. It can be used to make an API call to submit the data to the server.
     * @param data
     */
    const onSubmit = async (data: SetupYourWalletFormValue) => {
        try {
            const payload: WalletSetupRequestPayload = {
                userId: userId ?? '',
                bankDetails: {
                    userId: userId ?? '',
                    accountHolderName: data?.bank_account_name || '',
                    bankName: data?.bank_name || '',
                    accountNumber: data?.bank_account_number || '',
                    ifscCode: data?.ifsc_code || '',
                    branchName: data?.bank_branch_name || '',
                    branchCity: data?.bank_branch_city || '',
                    branchAddress: data?.bank_branch_address || '',
                },
                businessDetails: {
                    userId: userId ?? '',
                    businessName: data?.business_name || '',
                    businessAddress: data?.business_address || '',
                    businessType: 'BUSINESS_TYPE',
                    businessRegistrationNumber:
                        data?.trade_license_number || '',
                    ...(isActive &&
                        isGstVerified &&
                        verifiedGst?.gstin && {
                            gstNumber: verifiedGst.gstin,
                        }),
                    district: data?.district || '',
                    pincode: data?.pincode || '',
                    state: data?.state || '',
                    city: data?.city || '',
                    latitude: GetLocation?.latitude || 0,
                    longitude: GetLocation?.longitude || 0,
                    isGstRegistered: isActive,
                },
            };
            setUpWalletMutate(
                { payload, userId },
                {
                    onSuccess: (res) => {
                        if (res?.status === 'DETAILS_SUBMITTED') {
                            showToast(
                                'success',
                                'Details submitted successfully',
                            );
                            setIsWalletFormFill(true);
                            setWalletSubmissionId(
                                res?.walletSubmissionId || '',
                            );
                        }
                    },
                    onError: (error) => {
                        showToast(
                            'error',
                            error?.message ??
                                'Something went wrong. Please try again',
                        );
                    },
                },
            );
        } catch (error) {
            console.log('Submit Error:', error);
        }
    };

    // useEffect(() => {
    //     setValue('business_name', 'Pratik Enterprise Pvt. Ltd.');
    //     setValue('bank_branch_address', 'Park Street Branch');
    //     setValue('bank_branch_city', 'Kolkata');
    //     setValue('bank_branch_name', 'Park Street');
    //     setValue('city', 'Kolkata');
    //     setValue('district', 'Kolkata');
    //     setValue('state', 'West Bengal');
    //     setValue('trade_license_number', 'TL7026KOL4456');
    //     setValue('pincode', '700038');
    //     setValue('business_address', '12 Park Street, Kolkata, West Bengal');
    // }, [setValue]);

    useEffect(() => {
        if (!isBankVerified || !bankAccount) {
            return;
        }

        setValue('bank_name', bankAccount.bank_name, { shouldValidate: true });
        setValue('bank_account_name', bankAccount.accountHolderName, {
            shouldValidate: true,
        });
        setValue('bank_account_number', bankAccount.beneficiaryAccountNumber, {
            shouldValidate: true,
        });
        setValue('ifsc_code', bankAccount.beneficiaryIfscCode, {
            shouldValidate: true,
        });
    }, [bankAccount, isBankVerified, setValue]);

    /**
     * This is the header content for the wallet setup screen. It changes based on whether the wallet form is filled or not.
     */
    const headerContent = useMemo(
        () =>
            isWalletFormFill
                ? {
                      title: 'Upload Wallet Documents',
                      type: 'UPLOAD_WALLET_DOCUMENTS',
                  }
                : {
                      title: 'Setup Your Wallet',
                      type: 'SETUP_YOUR_WALLET',
                  },
        [isWalletFormFill],
    );

    /**
     * Get Current Address From Latitude & Longitude
     */
    const getCurrentAddress = async (latitude: number, longitude: number) => {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'User-Agent': 'MyReactNativeApp/1.0',
                },
            },
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        return data?.display_name || '';
    };

    /**
     * Fetch User Current Location + Address
     */
    const fetchLocation = useCallback(async () => {
        try {
            setSkipAppLock(true);
            const hasPermission = await requestLocationPermission();

            if (!hasPermission) {
                return;
            }

            setIsAddressLoading(true);

            const location = await getCurrentLocation();

            if (!location) {
                return;
            }

            /**
             * Prevent unnecessary rerender
             */
            if (
                GetLocation?.latitude === location?.latitude &&
                GetLocation?.longitude === location?.longitude
            ) {
                return;
            }

            /**
             * Save Location
             */
            setGetLocation({
                latitude: location.latitude,
                longitude: location.longitude,
            });

            /**
             * Fetch Address
             */
            const address = await getCurrentAddress(
                location.latitude,
                location.longitude,
            );

            setCurrentAddress(address);
        } catch (error) {
            console.log('Location Error:', error);
        } finally {
            setSkipAppLock(false);
            setIsAddressLoading(false);
        }
    }, [GetLocation, setSkipAppLock]);

    /**
     * Fetch Location On Screen Focus
     */
    useFocusEffect(
        useCallback(() => {
            const shouldFetchLocation =
                isBankVerified && !currentAddress && !WalletSubmissionId;

            if (shouldFetchLocation) {
                fetchLocation();
            }
        }, [fetchLocation, WalletSubmissionId, currentAddress, isBankVerified]),
    );

    /**
     * This is the return statement of the hook. It returns all the necessary data and functions to be used in the wallet setup screen.
     */
    return {
        control,
        handleSubmit,
        onSubmit,
        showWalletModal,
        setShowWalletModal,
        onWalletModalClose,
        walletData,
        isWalletFormFill,
        headerContent,
        openModal,
        gstin,
        scrollRef,
        isAddressLoading,
        currentAddress,
        isActive,
        handleGstToggle,
        handleOpenGstModal,
        handleGstVerify,
        isGstVerified,
        isGstVerificationPending,
        isGstModal,
        setIsGstModal,
        scrollY,
        onScroll,
        isPending,
        WalletSubmissionId,
        modalType,
        isBankVerified,
    };
};
export default useSetupYourWalletViewModel;
