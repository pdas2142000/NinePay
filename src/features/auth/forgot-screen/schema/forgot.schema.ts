import * as yup from 'yup';
import Formfields from '@core/forms/formFields.json';

export const ForgotSchema = yup.object().shape({
    userId: yup
        .string()
        .required(Formfields.Forgot.userId.errors.required)
        .max(
            Formfields.Forgot.userId.validation.max,
            Formfields.Forgot.userId.errors.max,
        )
        .matches(
            /^([a-zA-Z0-9]+|[6-9]\d{9})$/,
            Formfields.Forgot.userId.errors.valid,
        ),
});
