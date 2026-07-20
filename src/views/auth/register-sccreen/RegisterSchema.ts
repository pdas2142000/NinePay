/**Liabary */
import * as yup from 'yup';

/**Local Import */
import Formfields from '../../../components/forms/core/formFields.json';
import {
    RegisterRoleFormValues,
    VarificationFormValues,
} from './model/register.model';

/**Main export */
export const RegisterRoleSchema: yup.ObjectSchema<RegisterRoleFormValues> =
    yup.object({
        role: yup.string().required(Formfields.Register.role.errors.required),
    });

export const VerificationFieldsSchema: yup.ObjectSchema<VarificationFormValues> =
    yup.object({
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
    });
