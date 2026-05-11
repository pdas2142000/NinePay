import * as yup from 'yup';
import Formfields from '../formFields.json';

export const ForgotSchema = yup.object().shape({
    userId: yup
        .string()
        .required(Formfields.Forgot.userId.errors.required)
        .matches(
            new RegExp(Formfields.Forgot.userId.validation.pattern),
            Formfields.Login.userId.errors.valid,
        ),
});
