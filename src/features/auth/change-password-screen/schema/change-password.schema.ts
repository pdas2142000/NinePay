import * as yup from 'yup';
import Formfields from '@core/forms/formFields.json';

export const ChangePasswordSchema = yup.object().shape({
    password: yup
        .string()
        .required(Formfields.Change_Passwprd.password.errors.required)
        .matches(
            new RegExp(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[/@#*_\-&$])[A-Za-z\d/@#*_\-&$]{8,}$/,
            ),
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
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[/@#*_\-&$])[A-Za-z\d/@#*_\-&$]{8,}$/,
            ),
            Formfields.Change_Passwprd.confirm_password.errors.valid,
        )
        .min(
            Formfields.Change_Passwprd.confirm_password.validation.min,
            Formfields.Change_Passwprd.confirm_password.errors.min,
        ),
});
