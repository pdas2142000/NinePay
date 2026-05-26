import * as yup from 'yup';
import Formfields from '../formFields.json';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const fileValidation = (requiredMessage: string, sizeMessage: string) =>
    yup
        .object()
        .nullable()
        .required(requiredMessage)
        .test(
            'fileSize',
            sizeMessage,
            (value: any) => !!value && value.size <= MAX_FILE_SIZE,
        );

export const WalletDocumentSchema = yup.object().shape({
    cancelled_cheque: fileValidation(
        Formfields.Wallet_Document.cancelled_cheque.errors.required,
        Formfields.Wallet_Document.cancelled_cheque.errors.size,
    ),

    shop_photo: fileValidation(
        Formfields.Wallet_Document.shop_photo.errors.required,
        Formfields.Wallet_Document.shop_photo.errors.size,
    ),

    trade_license: fileValidation(
        Formfields.Wallet_Document.trade_license.errors.required,
        Formfields.Wallet_Document.trade_license.errors.size,
    ),

    bank_certificate: fileValidation(
        Formfields.Wallet_Document.bank_certificate.errors.required,
        Formfields.Wallet_Document.bank_certificate.errors.size,
    ),

    udyam_or_msme: fileValidation(
        Formfields.Wallet_Document.udyam_or_msme.errors.required,
        Formfields.Wallet_Document.udyam_or_msme.errors.size,
    ),
    gst_certificate: fileValidation(
        Formfields.Wallet_Document.gst_certificate.errors.required,
        Formfields.Wallet_Document.gst_certificate.errors.size,
    ),
    shop_establishment_certificate: fileValidation(
        Formfields.Wallet_Document.shop_establishment_certificate.errors
            .required,
        Formfields.Wallet_Document.shop_establishment_certificate.errors.size,
    ),
    cin_registration: fileValidation(
        Formfields.Wallet_Document.cin_registration.errors.required,
        Formfields.Wallet_Document.cin_registration.errors.size,
    ),
    other_document: fileValidation(
        Formfields.Wallet_Document.other_document.errors.required,
        Formfields.Wallet_Document.other_document.errors.size,
    ),
});
