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

    /**Context */
    const { userId } = useAuth();
    const { walletDetails } = useWallet();

    /**Services */
    const { data: userResponseData } = useGetUserInformation(userId ?? '');
    const { data: uplodedDocumentsData } = useGetUserDocuments(userId ?? '');
    const { data: singleDocumentData, isPending } = useGetSingleDocument(
        documentId ?? '',
    );
    const { data: WalletInfo } = useWalletInfo(
        walletDetails?.walletSubmissionId ?? '',
    );

    console.log('WalletInfo', WalletInfo);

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
        (item: DocumentDataType | null, Id: string | null) => {
            setDocumentId(Id);
            setSelectedItem(item);
            setIsDocumentReviewModal(true);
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
        WalletInfo
    };
};

export default useDetailsViewModel;
