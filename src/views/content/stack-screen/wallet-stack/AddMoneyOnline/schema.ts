import * as yup from 'yup';
import Formfields from '../../../../../components/forms/core/formFields.json';

export const OnlineAddMoneySchema = yup.object().shape({
    amount: yup
        .string()
        .required(Formfields.menual_add_money.amount.errors.required)
        .matches(/^[0-9]+$/, Formfields.menual_add_money.amount.errors.valid)
        .test(
            'min-amount',
            Formfields.menual_add_money.amount.errors.min,
            (value) =>
                !value ||
                Number(value) >=
                    Formfields.menual_add_money.amount.validation.min,
        )
        .test(
            'max-amount',
            Formfields.menual_add_money.amount.errors.max,
            (value) =>
                !value ||
                Number(value) <=
                    Formfields.menual_add_money.amount.validation.max,
        ),
});
