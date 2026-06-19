/**Liabary */
import * as yup from 'yup';

/**Local Import */
import Formfields from '../formFields.json';
import { ProfileDetailsFormValues } from '../../../../models/auth-models/profileDetails.model';

/**Main export */
export const ProfileDetailsSchema: yup.ObjectSchema<ProfileDetailsFormValues> =
    yup.object({
        fullname: yup
            .string()
            .trim()
            .required(Formfields.Register.fullname.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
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

        confirm_fullname: yup
            .string()
            .trim()
            .required(Formfields.Register.confirm_fullname.errors.required)
            .matches(
                /^[a-zA-Z\s]+$/,
                Formfields.Register.confirm_fullname.errors.valid,
            )
            .min(
                Formfields.Register.confirm_fullname.validation.min,
                Formfields.Register.confirm_fullname.errors.min,
            )
            .max(
                Formfields.Register.confirm_fullname.validation.max,
                Formfields.Register.confirm_fullname.errors.max,
            )
            .oneOf(
                [yup.ref('fullname')],
                Formfields.Register.confirm_fullname.errors.match,
            ),
        email: yup
            .string()
            .required(Formfields.Register.email.errors.required)
            .trim()
            .matches(
                new RegExp(
                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|in|org|net|co|edu)$/i,
                ),
                Formfields.Register.email.errors.valid,
            )
            .max(
                Formfields.Register.email.validation.max,
                Formfields.Register.email.errors.max,
            ),

        confirm_email: yup
            .string()
            .required(Formfields.Register.confirm_email.errors.required)
            .trim()
            .matches(
                new RegExp(
                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|in|org|net|co|edu)$/i,
                ),
                Formfields.Register.confirm_email.errors.valid,
            )
            .max(
                Formfields.Register.confirm_email.validation.max,
                Formfields.Register.confirm_email.errors.max,
            )
            .oneOf(
                [yup.ref('email')],
                Formfields.Register.confirm_email.errors.match,
            ),

        phone: yup
            .string()
            .required(Formfields.Register.phone.errors.required)
            .matches(
                new RegExp(/^[6-9]\d{9}$/),
                Formfields.Register.phone.errors.valid,
            )
            .max(
                Formfields.Register.phone.validation.max,
                Formfields.Register.phone.errors.valid,
            ),
        role: yup.string().required(Formfields.Register.role.errors.required),

        district: yup
            .string()
            .required(Formfields.Register.district.errors.required)
            .trim()
            .matches(
                new RegExp(/^[a-zA-Z0-9]([a-zA-Z0-9]|(\s(?!\s)))*[a-zA-Z0-9]$/),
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
            .trim()
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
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
                new RegExp(/^[1-9]\d{5}$/),
                Formfields.Register.pincode.errors.valid,
            )
            .max(
                Formfields.Register.pincode.validation.max,
                Formfields.Register.pincode.errors.valid,
            ),
        full_address: yup
            .string()
            .required(Formfields.Register.full_address.errors.required)
            .trim()
            .matches(
                new RegExp(
                    /^[a-zA-Z0-9][a-zA-Z0-9,\-/.]*(?:\s[a-zA-Z0-9,\-/.]+)*$/,
                ),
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
                new RegExp(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/),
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
                new RegExp(/^[2-9]\d{11}$/),
                Formfields.Register.aadhaar_number.errors.valid,
            )
            .max(
                Formfields.Register.aadhaar_number.validation.max,
                Formfields.Register.aadhaar_number.errors.max,
            ),
        gstin: yup
            .string()
            .trim()
            .nullable()
            .notRequired()
            .transform((value) => (value === '' ? null : value))
            .matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{3}$/, {
                message: Formfields.Register.gstin.errors.valid,
                excludeEmptyString: true,
            })
            .max(
                Formfields.Register.gstin.validation.max,
                Formfields.Register.gstin.errors.max,
            ),
    });
