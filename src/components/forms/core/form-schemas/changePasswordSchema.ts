import * as yup from 'yup';
import Formfields from '../formFields.json';

export const ChangePasswordSchema = yup.object().shape({
    password: yup
        .string()
        .required(Formfields.Change_Passwprd.password.errors.required)
        .matches(
            new RegExp(Formfields.Change_Passwprd.password.validation.pattern),
            Formfields.Change_Passwprd.password.errors.valid,
        )
        .min(
            Formfields.Change_Passwprd.password.validation.min,
            Formfields.Change_Passwprd.password.errors.min,
        ),
    confirm_password: yup
        .string()
        .required(Formfields.Change_Passwprd.confirm_password.errors.required)
        .oneOf([yup.ref('password')], 'Confirm password must match password')
        .matches(
            new RegExp(
                Formfields.Change_Passwprd.confirm_password.validation.pattern,
            ),
            Formfields.Change_Passwprd.confirm_password.errors.valid,
        )
        .min(
            Formfields.Change_Passwprd.confirm_password.validation.min,
            Formfields.Change_Passwprd.confirm_password.errors.min,
        ),
});
