/**React Imports */
import { useCallback, useMemo, useState } from 'react';

/**Local Imports */
import {
    DetailsToggleOption,
    DetailsType,
} from '@models/content-models/details/details.model';
import { DocumentDataType } from '@models/auth-models/documentReview.model';

/**Hooks */
import useScrollHandler from '@hooks/useScrollHandler';

/**Liabary */
import { useFocusEffect } from '@react-navigation/native';

/**Context */
import { useAuth } from '@context/auth-context/AuthContext';
import { useWallet } from '@context/wallet-context/WalletContext';

/**Services */
import {
    useGetSingleDocument,
    useGetUserDocuments,
    useGetUserInformation,
} from '@services/auth/auth.query';
import { useWalletInfo } from '@services/content/wallet/wallet.query';

/**Main export  */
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

    const isWalletApprove = walletDetails?.walletUserStatus === 'APPROVED';

    /**Services */
    const {
        data: userResponseData,
        isLoading: isUserLoading,
        isError: isUserError,
    } = useGetUserInformation(userId ?? '');
    const { data: uplodedDocumentsData } = useGetUserDocuments(userId ?? '');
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
        selectedType === 'MY_DETAILS' ? isUserLoading : walletInfoLoading;
    const isError =
        selectedType === 'MY_DETAILS' ? isUserError : walletInfoError;

    /**
     * Extract Uploaded Documents
     */
    const extractArratDocument = useMemo(
        () =>
            uplodedDocumentsData?.documents?.map((item: any) => ({
                fileName: item.originalFilename,
                documentId: item.documentId,
                documentType: item.documentType,
            })) ?? [],
        [uplodedDocumentsData],
    );

    /**
     * Tab Data
     */
    const TabData: DetailsToggleOption<DetailsType>[] = [
        { label: 'My Details', value: 'MY_DETAILS' },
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
        scrollY,
        onScroll,
        scrollRef,
        selectedType,
        setSelectedType,
        TabData,
        userResponseData,
        isDocumentReviewModal,
        setIsDocumentReviewModal,
        selectedItem,
        openModal,
        extractArratDocument,
        singleDocumentData,
        isPending,
        documentId,
        WalletInfo,
        isDetailsLoading,
        isWalletApprove,
        isError,
    };
};

export default useDetailsViewModel;
