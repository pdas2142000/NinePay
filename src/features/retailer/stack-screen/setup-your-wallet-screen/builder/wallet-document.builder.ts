/**Library */
import { Control } from 'react-hook-form';

/**Local Import */
import { WalletDocumentBuilderItem } from '../model/walletDocument.model';

export const WalletDocumentBuilder = (
    control: Control<any>,
    gstin?: string | undefined | null,
): WalletDocumentBuilderItem[] => {
    return [
        {
            name: 'cancelled_cheque',
            parent: 'Wallet_Document',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: false,
            isPeviewImage: true,
            docType: 'CANCELLED_CHEQUE',
            isPreviewImage: false,
        },
        {
            name: 'shop_photo',
            parent: 'Wallet_Document',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: false,
            isPeviewImage: true,
            docType: 'SHOP_PHOTO',
            isPreviewImage: false,
        },
        {
            name: 'trade_license',
            parent: 'Wallet_Document',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: false,
            isPeviewImage: true,
            docType: 'TRADE_LICENSE',
            isPreviewImage: false,
        },
        ...(gstin
            ? [
                  {
                      name: 'gst_certificate',
                      parent: 'Wallet_Document',
                      type: 'file',
                      label: true,
                      placeholder: true,
                      control: control,
                      isDataUpload: false,
                      isPeviewImage: true,
                      docType: 'GST_CERTIFICATE',
                      isPreviewImage: false,
                  },
              ]
            : []),
        {
            name: 'udyam_or_msme',
            parent: 'Wallet_Document',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: false,
            isPeviewImage: true,
            docType: 'UDYAM_OR_MSME',
            isOptional: true,
            isPreviewImage: false,
        },
        {
            name: 'other_document',
            parent: 'Wallet_Document',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: false,
            isPeviewImage: true,
            docType: 'BANK_CERTIFICATE',
            isOptional: true,
            isPreviewImage: false,
        },
    ];
};
