/**React Imports */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BackHandler } from 'react-native';

/**Context */
import { useUserProfile } from '@context/user-profile-context/UserProfileContext';

/**Types */
import {
    DocumentDataType,
    DocumentReviewProps,
    ModalType,
} from '@models/auth-models/documentReview.model';

/**Services */
import {
    useGetSingleDocument,
    useGetUserDocuments,
    useGetUserInformation,
} from '@services/auth/auth.query';

/**Main Export */
const useDocumentReviewViewModel = ({ prevStep }: DocumentReviewProps) => {
    const { user, clearUser } = useUserProfile();

    /**
     * States
     */
    const [isDocumentReviewModal, setIsDocumentReviewModal] =
        useState<boolean>(false);
        const [selectedItem, setSelectedItem] = useState<DocumentDataType | null>(
            null,
        );
    const [modalType, setModalType] = useState<ModalType>('');
    const [documentId, setDocumentId] = useState<string | null>(null);

    /**
     * APIs
     */
    const { data: userResponseData } = useGetUserInformation(
        user?.userId ?? '',
    );
    const { data: uplodedDocumentsData } = useGetUserDocuments(
        user?.userId ?? '',
    );
    const { data: singleDocumentData, isPending } = useGetSingleDocument(
        documentId ?? '',
    );

    /**
     * Close Modal
     */
    const onModalClose = useCallback(() => {
        setIsDocumentReviewModal(false);
        setModalType('');
    }, []);

    /**
     * Open Modal
     */
    const openModal = useCallback(
        (item: DocumentDataType | null, type: ModalType, Id: string | null) => {
            setDocumentId(Id);
            setSelectedItem(item);
            setModalType(type);
            setIsDocumentReviewModal(true);
        },
        [],
    );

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
     * Hardware Back Handler
     */
    useEffect(() => {
        const backAction = () => {
            clearUser();
            return false;
        };
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction,
        );
        return () => backHandler.remove();
    }, [clearUser]);

    return {
        modalType,
        isPending,
        selectedItem,
        userResponseData,
        singleDocumentData,
        isDocumentReviewModal,
        extractArratDocument,
        documentId,
        prevStep,
        setIsDocumentReviewModal,
        openModal,
        onModalClose,
    };
};

export default useDocumentReviewViewModel;
