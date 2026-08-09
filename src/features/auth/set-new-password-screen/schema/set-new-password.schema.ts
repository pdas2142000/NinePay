import * as yup from 'yup';
import Formfields from '@core/forms/formFields.json';

export const SetNewPasswordSchema = yup.object().shape({
    otp: yup
        .string()
        .required(Formfields.Set_New_Password.otp.errors.required)
        .matches(/^\d{6}$/, 'OTP must be a 6-digit number'),

    password: yup
        .string()
        .required(Formfields.Set_New_Password.password.errors.required)
        .matches(
            new RegExp(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[/@#*_\-&$])[A-Za-z\d/@#*_\-&$]{8,}$/,
            ),
            Formfields.Set_New_Password.password.errors.valid,
        )
        .min(
            Formfields.Set_New_Password.password.validation.min,
            Formfields.Set_New_Password.password.errors.min,
        ),
    confirm_password: yup
        .string()
        .required(Formfields.Set_New_Password.confirm_password.errors.required)
        .oneOf([yup.ref('password')], 'Confirm password must match password')
        .matches(
            new RegExp(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[/@#*_\-&$])[A-Za-z\d/@#*_\-&$]{8,}$/,
            ),
            Formfields.Set_New_Password.confirm_password.errors.valid,
        )
        .min(
            Formfields.Set_New_Password.confirm_password.validation.min,
            Formfields.Set_New_Password.confirm_password.errors.min,
        ),
});
