import * as yup from 'yup';
import Formfields from '../formFields.json';

export const OtpSchema = yup.object().shape({
    otp: yup.string().required(Formfields.OTP.otp.errors.required),
});
