/**Library */
import * as yup from 'yup';

/**Local Import */
import Formfields from '@core/forms/formFields.json';

export const DepositSlipSchema = yup.object().shape({
    file: yup
        .object()
        .required(Formfields.menual_deposit_slip.file.errors.required),
});
