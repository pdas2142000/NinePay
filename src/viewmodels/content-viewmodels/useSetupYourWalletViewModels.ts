/*React Imports*/
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/*Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useFocusEffect } from '@react-navigation/native';

/*Local Import*/
import {
    ReviewWalletItem,
    SetupYourWalletFormValue,
} from '../../models/content-models/setupYourWallet';
import { SetupYourWalletSchema } from '../../components/forms/core/form-schemas/setupYourWalletSchema';
import {
    getCurrentLocation,
    requestLocationPermission,
} from '../../services/media/location.service';
import useScrollHandler from '../../hooks/useScrollHandler';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/component/ScrollView';

/**Main Export */
const useSetupYourWalletViewModels = () => {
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
    const [isCorrectAddress, setIsCorrectAddress] = useState<boolean>(false);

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
    const { control, handleSubmit, watch } =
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
            label: 'Business Type',
            value: data?.business_type || '---',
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
            value: data?.bank_account_name || '---',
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
            value: data?.bank_account_name || '---',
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
    const openModal = (data: SetupYourWalletFormValue) => {
        setWalletData(ReviewWalletData(data));
        setIsGstModal(false);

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
            setIsWalletFormFill(true);

            console.log('Final Submit:', data);

            // API CALL HERE

            setShowWalletModal(false);
        } catch (error) {
            console.log('Submit Error:', error);
        }
    };

    // useEffect(() => {
    //     setValue('business_name', 'sdasdfasdf');
    //     setValue('bank_account_name', 'afasdfasd');
    //     setValue('bank_account_number', '65656565656565656565');
    //     setValue('bank_name', 'dfasdfasd');
    //     setValue('bank_branch_address', 'dfasdfasd');
    //     setValue('bank_branch_city', 'dfasdfasd');
    //     setValue('ifsc_code', 'sbin0000002');
    //     setValue('bank_branch_name', 'sadfasdf');
    //     setValue('city', 'fasdsfs');
    //     // setValue('gstin', '27ABCDE1234F1Z5');
    //     setValue('district', 'fasdsfs');
    //     setValue('state', 'fasdsfs');
    //     setValue('trade_license_number', 'TL2026KOL4589');
    //     setValue('business_type', 'sadfasd');
    //     setValue('business_type', 'sadfasd');
    //     setValue('business_address', 'sadfasd');
    // }, [setValue]);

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
            setIsAddressLoading(false);
        }
    }, [GetLocation]);

    /**
     * Fetch Location On Screen Focus
     */
    useFocusEffect(
        useCallback(() => {
            fetchLocation();
        }, [fetchLocation]),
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
        watch,
        gstin,
        scrollRef,
        isAddressLoading,
        currentAddress,
        isActive,
        setIsActive,
        isGstModal,
        setIsGstModal,
        isCorrectAddress,
        setIsCorrectAddress,
        scrollY,
        onScroll,
    };
};
export default useSetupYourWalletViewModels;
