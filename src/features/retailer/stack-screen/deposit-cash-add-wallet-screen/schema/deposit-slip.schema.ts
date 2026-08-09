import * as yup from 'yup';
import Formfields from '@formsCore/formFields.json';

export const DepositSlipSchema = yup.object().shape({
    file: yup
        .object()
        .required(Formfields.menual_deposit_slip.file.errors.required),
});
