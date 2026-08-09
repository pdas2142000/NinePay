import * as yup from 'yup';
import Formfields from '@core/forms/formFields.json';

export const LoginSchema = yup.object().shape({
    userId: yup
        .string()
        .trim()
        .required(Formfields.Login.userId.errors.required)
        .matches(
            new RegExp(/^([a-zA-Z0-9]{1,50}|[6-9]\d{9})$/),
            Formfields.Login.userId.errors.valid,
        ),

    password: yup
        .string()
        .trim()
        .required(Formfields.Login.password.errors.required)
        .matches(
            new RegExp(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[/@#*_\-&$])[A-Za-z\d/@#*_\-&$]{8,}$/,
            ),
            Formfields.Login.password.errors.valid,
        )
        .min(
            Formfields.Login.password.validation.min,
            Formfields.Login.password.errors.min,
        ),
});
