/**Library */
import * as yup from 'yup';

/**Local Imports */
import Formfields from '@core/forms/formFields.json';

const fields = Formfields.menual_add_money;

export const WithdrawMoneyOfflineSchema = yup.object().shape({
    amount: yup
        .string()
        .required(fields.amount.errors.required)
        .matches(/^[0-9]+$/, fields.amount.errors.valid)
        .test(
            'min-amount',
            fields.amount.errors.min,
            (value) => !value || Number(value) >= fields.amount.validation.min,
        )
        .test(
            'max-amount',
            fields.amount.errors.max,
            (value) => !value || Number(value) <= fields.amount.validation.max,
        ),
    bankDetailsId: yup.string().required(fields.select_bank.errors.required),
    note: yup
        .string()
        .trim()
        .required(fields.note.errors.required)
        .min(fields.note.validation.min, fields.note.errors.min)
        .max(fields.note.validation.max, fields.note.errors.max)
        .matches(/^[a-zA-Z0-9\s.,'()&/-]+$/, fields.note.errors.valid),
});
