import useScrollHandler from '@hooks/useScrollHandler';
import { DocumentInfo } from '../model/document.model';
import DocumentIcon from '@svgs/document-fill.svg';
import useDocumentDownload from '@hooks/useDocumentDownload';

const useDocumentViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { downloadDocument, isDownloading, progress } = useDocumentDownload();

    const documentList: DocumentInfo[] = [
        {
            id: 1,
            name: 'Aadhaar Card',
            type: 'image',
            documentType: 'ID_CARD',
            url: 'https://camo.githubusercontent.com/5e45bc648dba68520ce949a53690af6bcef2880f84a1d46cbb1636649afd6d84/68747470733a2f2f796176757a63656c696b65722e6769746875622e696f2f73616d706c652d696d616765732f696d6167652d313032312e6a7067',
            Icon: DocumentIcon,
        },
        {
            id: 2,
            name: 'PAN Card',
            type: 'image',
            documentType: 'MERCHANT_CERTIFICATE',
            url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3QLa2NaGkI_Zh2GHS0AzrV7JRtKvkYJBuEnGoaxHYA1X_Wk6CJhbCeoU&s=10',
            Icon: DocumentIcon,
        },
        {
            id: 3,
            name: 'Driving License',
            type: 'pdf',
            documentType: 'ID_CARD',
            url: 'https://www.antennahouse.com/hubfs/xsl-fo-sample/pdf/basic-link-1.pdf',
            Icon: DocumentIcon,
        },
        {
            id: 4,
            name: 'Bank Statement',
            type: 'pdf',
            documentType: 'MERCHANT_CERTIFICATE',
            url: 'https://ontheline.trincoll.edu/images/bookdown/sample-local-pdf.pdf',
            Icon: DocumentIcon,
        },
        {
            id: 5,
            name: 'Cancelled Cheque',
            type: 'pdf',
            documentType: 'ID_CARD',
            url: 'https://pdfobject.com/pdf/sample.pdf',
            Icon: DocumentIcon,
        },
    ];

    return {
        scrollY,
        onScroll,
        scrollRef,
        documentList,
        downloadDocument,
        isDownloading,
        progress,
    };
};

export default useDocumentViewModel;
