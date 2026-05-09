import * as yup from 'yup';
import Formfields from '../core/formFields.json';

export const LoginSchema = yup.object().shape({
    userId: yup
        .string()
        .required(Formfields.Login.userId.errors.required)
        .matches(
            new RegExp(Formfields.Login.userId.validation.pattern),
            Formfields.Login.userId.errors.valid,
        ),

    password: yup
        .string()
        .required(Formfields.Login.password.errors.required)
        .matches(
            new RegExp(Formfields.Login.password.validation.pattern),
            Formfields.Login.password.errors.valid,
        )
        .min(
            Formfields.Login.password.validation.min,
            Formfields.Login.password.errors.min,
        ),
});

export const ForgotSchema = yup.object().shape({
    userId: yup
        .string()
        .required(Formfields.Forgot.userId.errors.required)
        .matches(
            new RegExp(Formfields.Forgot.userId.validation.pattern),
            Formfields.Login.userId.errors.valid,
        ),
});

export const RegisterSchema = yup.object().shape({
    fullname: yup
        .string()
        .required(Formfields.Register.fullname.errors.required)
        .matches(
            new RegExp(Formfields.Register.fullname.validation.pattern),
            Formfields.Register.fullname.errors.valid,
        )
        .min(
            Formfields.Register.fullname.validation.min,
            Formfields.Register.fullname.errors.min,
        )
        .max(
            Formfields.Register.fullname.validation.max,
            Formfields.Register.fullname.errors.max,
        ),

    email: yup
        .string()
        .required(Formfields.Register.email.errors.required)
        .matches(
            new RegExp(Formfields.Register.email.validation.pattern),
            Formfields.Register.email.errors.valid,
        )
        .max(
            Formfields.Register.email.validation.max,
            Formfields.Register.email.errors.max,
        ),

    phone: yup
        .string()
        .required(Formfields.Register.phone.errors.required)
        .matches(
            new RegExp(Formfields.Register.phone.validation.pattern),
            Formfields.Register.phone.errors.valid,
        ),
    role: yup
        .object({
            id: yup.string(),
            value: yup.string(),
        })
        .nullable()
        .required(Formfields.Register.role.errors.required)
        .test(
            'role-selected',
            Formfields.Register.role.errors.required,
            (value) => {
                return !!value?.id && !!value?.value;
            },
        ),

    district: yup
        .string()
        .required(Formfields.Register.district.errors.required)
        .matches(
            new RegExp(Formfields.Register.district.validation.pattern),
            Formfields.Register.district.errors.valid,
        )
        .min(
            Formfields.Register.district.validation.min,
            Formfields.Register.district.errors.min,
        )
        .max(
            Formfields.Register.district.validation.max,
            Formfields.Register.district.errors.max,
        ),

    state: yup
        .string()
        .required(Formfields.Register.state.errors.required)
        .matches(
            new RegExp(Formfields.Register.state.validation.pattern),
            Formfields.Register.state.errors.valid,
        )
        .min(
            Formfields.Register.state.validation.min,
            Formfields.Register.state.errors.min,
        )
        .max(
            Formfields.Register.state.validation.max,
            Formfields.Register.state.errors.max,
        ),

    pincode: yup
        .string()
        .required(Formfields.Register.pincode.errors.required)
        .matches(
            new RegExp(Formfields.Register.pincode.validation.pattern),
            Formfields.Register.pincode.errors.valid,
        ),

    full_address: yup
        .string()
        .required(Formfields.Register.full_address.errors.required)
        .matches(
            new RegExp(Formfields.Register.full_address.validation.pattern),
            Formfields.Register.full_address.errors.valid,
        )
        .min(
            Formfields.Register.full_address.validation.min,
            Formfields.Register.full_address.errors.min,
        )
        .max(
            Formfields.Register.full_address.validation.max,
            Formfields.Register.full_address.errors.max,
        ),

    pan_number: yup
        .string()
        .required(Formfields.Register.pan_number.errors.required)
        .matches(
            new RegExp(Formfields.Register.pan_number.validation.pattern),
            Formfields.Register.pan_number.errors.valid,
        )
        .max(
            Formfields.Register.pan_number.validation.max,
            Formfields.Register.pan_number.errors.max,
        ),

    aadhaar_number: yup
        .string()
        .required(Formfields.Register.aadhaar_number.errors.required)
        .matches(
            new RegExp(Formfields.Register.aadhaar_number.validation.pattern),
            Formfields.Register.aadhaar_number.errors.valid,
        )
        .max(
            Formfields.Register.aadhaar_number.validation.max,
            Formfields.Register.aadhaar_number.errors.max,
        ),
});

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
