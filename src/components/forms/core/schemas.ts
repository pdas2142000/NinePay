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
