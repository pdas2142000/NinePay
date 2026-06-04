import * as yup from 'yup';
import Formfields from '../formFields.json';

export const RechargeWalletSchema = yup.object().shape({
    deposit_mode: yup
        .string()
        .required(Formfields.menual_add_money.deposit_mode.errors.required),
    transaction_id: yup
        .string()
        .required(Formfields.menual_add_money.transaction_id.errors.required)
        .min(
            Formfields.menual_add_money.transaction_id.validation.min,
            Formfields.menual_add_money.transaction_id.errors.min,
        )
        .max(
            Formfields.menual_add_money.transaction_id.validation.max,
            Formfields.menual_add_money.transaction_id.errors.max,
        ),
    transaction_date: yup
        .string()
        .required(Formfields.menual_add_money.transaction_date.errors.required),
    note: yup
        .string()
        .notRequired()
        .min(
            Formfields.menual_add_money.note.validation.min,
            Formfields.menual_add_money.note.errors.min,
        )
        .max(
            Formfields.menual_add_money.note.validation.max,
            Formfields.menual_add_money.note.errors.max,
        )
        .nullable(),
});
