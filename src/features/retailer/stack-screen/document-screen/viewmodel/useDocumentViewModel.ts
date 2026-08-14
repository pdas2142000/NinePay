import { useScrollHandler } from '@hooks';
import { DocumentInfo } from '../model/document.model';
import DocumentIcon from '@svgs/document-fill.svg';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useRetailerDocuments } from '../api/document.query';
import { Linking } from 'react-native';
import { useToast } from '@store/toast/toast.selector';

const formatDocumentName = (documentType: string) =>
    documentType
        .toLowerCase()
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

const getDocumentFileType = (url: string): DocumentInfo['type'] => {
    const path = url.split('?')[0].toLowerCase();
    return path.endsWith('.pdf') ? 'pdf' : 'image';
};

const useDocumentViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId, extractUserData } = useAuth();
    const { showToast } = useToast();
    const displayId = extractUserData()?.['cognito:username'] ?? '';

    const { data, isLoading, isError } = useRetailerDocuments(
        userId,
        displayId,
    );

    const documentList: DocumentInfo[] = (data?.documents ?? []).map(
        (document, index) => ({
            id: index + 1,
            name: formatDocumentName(document.documentType),
            type: getDocumentFileType(document.url),
            documentType: document.documentType,
            url: document.url,
            Icon: DocumentIcon,
        }),
    );

    const openDocument = async (document: DocumentInfo) => {
        try {
            await Linking.openURL(document.url);
        } catch {
            showToast('error', 'Unable to open this document');
        }
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        documentList,
        isLoading,
        isError,
        openDocument,
    };
};

export default useDocumentViewModel;
