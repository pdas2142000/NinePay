/**React Imports */
import { useCallback, useState } from 'react';

/**Library */
import { useFocusEffect } from '@react-navigation/native';

/**Local Import */
import { DetailsToggleOption, DetailsType } from '../model/details.model';
import {
    useGetSingleDocument,
    useGetUserInformation,
} from '../api/details.query';
import { useWalletInfo } from '@features/retailer/tab-screen/wallet-screen/api/wallet.query';

/**Context */
import { useWallet } from '@store/wallet/wallet.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import { useScrollHandler } from '@hooks';
import { DocumentDataType } from '../model/documentReview.model';

const useDetailsViewModel = () => {
    const { onScroll, scrollRef, scrollY } = useScrollHandler();
    const [selectedType, setSelectedType] = useState<DetailsType>('MY_DETAILS');
    const [documentId, setDocumentId] = useState<string | null>(null);
    const [isDocumentReviewModal, setIsDocumentReviewModal] =
        useState<boolean>(false);
    const [selectedItem, setSelectedItem] = useState<DocumentDataType | null>(
        null,
    );
    const [apiType, setApiType] = useState<string | null>(null);

    /**Context */
    const { userId } = useAuth();
    const { walletDetails } = useWallet();

    const canViewShopDetails =
        walletDetails?.walletUserStatus === 'APPROVED' ||
        walletDetails?.walletUserStatus === 'UNDER_REVIEW';

    /**Services */
    const {
        data: userResponseData,
        isLoading: isUserLoading,
        isError: isUserError,
    } = useGetUserInformation(userId ?? '');
    const { data: singleDocumentData, isPending } = useGetSingleDocument(
        documentId ?? '',
        apiType ?? '',
    );

    const {
        data: WalletInfo,
        isLoading: walletInfoLoading,
        isError: walletInfoError,
    } = useWalletInfo(walletDetails?.walletSubmissionId ?? '');

    const isDetailsLoading =
        selectedType === 'MY_DETAILS'
            ? isUserLoading
            : canViewShopDetails
            ? walletInfoLoading
            : false;
    const isError =
        selectedType === 'MY_DETAILS'
            ? isUserError
            : canViewShopDetails
            ? walletInfoError
            : false;

    /**
     * Tab Data
     */
    const TabData: DetailsToggleOption<DetailsType>[] = [
        { label: 'Personal Details', value: 'MY_DETAILS' },
        { label: 'Shop Details', value: 'SHOP_DETAILS' },
    ];

    /**
     * Open Modal
     */
    const openModal = useCallback(
        (item: any | null, Id: string | null, type?: string | null) => {
            setDocumentId(Id);
            setSelectedItem(item);
            setIsDocumentReviewModal(true);
            setApiType(type ?? null);
        },
        [],
    );

    useFocusEffect(
        useCallback(() => {
            setSelectedType('MY_DETAILS');
        }, []),
    );

    return {
        isError,
        TabData,
        scrollY,
        onScroll,
        openModal,
        scrollRef,
        isPending,
        WalletInfo,
        documentId,
        selectedType,
        selectedItem,
        walletDetails,
        setSelectedType,
        canViewShopDetails,
        userResponseData,
        isDetailsLoading,
        singleDocumentData,
        isDocumentReviewModal,
        setIsDocumentReviewModal,
    };
};

export default useDetailsViewModel;
