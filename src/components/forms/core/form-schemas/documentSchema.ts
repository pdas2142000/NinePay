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

export const UploadDocumentSchema = yup.object().shape({
    aadhaar_front: fileValidation(
        Formfields.Documents.aadhaar_front.errors.required,
        Formfields.Documents.aadhaar_front.errors.size,
    ),

    aadhaar_back: fileValidation(
        Formfields.Documents.aadhaar_back.errors.required,
        Formfields.Documents.aadhaar_back.errors.size,
    ),

    pan_card: fileValidation(
        Formfields.Documents.pan_card.errors.required,
        Formfields.Documents.pan_card.errors.size,
    ),

    signature: fileValidation(
        Formfields.Documents.signature.errors.required,
        Formfields.Documents.signature.errors.size,
    ),

    profile_picture: fileValidation(
        Formfields.Documents.profile_picture.errors.required,
        Formfields.Documents.profile_picture.errors.size,
    ),
});
