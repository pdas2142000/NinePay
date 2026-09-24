import * as yup from 'yup';
import Formfields from '@core/forms/formFields.json';

const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[/@#*_\-&$])[A-Za-z\d/@#*_\-&$]{8,}$/;
const passwordMessages = Formfields.Profile_Change_Password;

const passwordSchema = (field: keyof typeof passwordMessages) =>
    yup
        .string()
        .trim()
        .required(passwordMessages[field].errors.required)
        .matches(passwordPattern, passwordMessages[field].errors.valid)
        .min(
            passwordMessages[field].validation.min,
            passwordMessages[field].errors.min,
        );

export const ProfileChangePasswordSchema = yup.object().shape({
    currentPassword: passwordSchema('currentPassword'),
    newPassword: passwordSchema('newPassword'),
    confirmPassword: passwordSchema('confirmPassword').oneOf(
        [yup.ref('newPassword')],
        passwordMessages.confirmPassword.errors.match,
    ),
});
