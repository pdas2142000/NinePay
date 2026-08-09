import * as yup from 'yup';
import Formfields from '@core/forms/formFields.json';

export const OtpSchema = yup.object().shape({
    otp: yup
        .string()
        .required(Formfields.OTP.otp.errors.required)
        .matches(/^\d{6}$/, 'OTP must be a 6-digit number'),
});
