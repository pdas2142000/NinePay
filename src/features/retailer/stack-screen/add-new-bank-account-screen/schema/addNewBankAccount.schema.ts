/** Libraries */
import * as yup from 'yup';

/** Local Imports */
import Formfields from '@core/forms/formFields.json';
import { AddNewBankAccountFormValue } from '../model/addNewBankAccount.model';

const fields = Formfields.Setup_Wallet;

/** Bank Account Schema */
export const AddNewBankAccountSchema: yup.ObjectSchema<AddNewBankAccountFormValue> =
    yup.object({
        bank_account_number: yup
            .string()
            .required(fields.bank_account_number.errors.required)
            .matches(/^[0-9]+$/, fields.bank_account_number.errors.valid)
            .min(
                fields.bank_account_number.validation.min,
                fields.bank_account_number.errors.min,
            )
            .max(
                fields.bank_account_number.validation.max,
                fields.bank_account_number.errors.max,
            ),
        ifsc_code: yup
            .string()
            .trim()
            .uppercase()
            .required(fields.ifsc_code.errors.required)
            .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, fields.ifsc_code.errors.valid)
            .length(
                fields.ifsc_code.validation.max,
                fields.ifsc_code.errors.max,
            ),
        bank_account_name: yup
            .string()
            .trim()
            .required(fields.bank_account_name.errors.required)
            .matches(
                /^[a-zA-Z0-9&.'()\-\s]+$/,
                fields.bank_account_name.errors.valid,
            )
            .min(
                fields.bank_account_name.validation.min,
                fields.bank_account_name.errors.min,
            )
            .max(
                fields.bank_account_name.validation.max,
                fields.bank_account_name.errors.max,
            ),
        bank_name: yup
            .string()
            .trim()
            .required(fields.bank_name.errors.required)
            .matches(/^[a-zA-Z&.\s]+$/, fields.bank_name.errors.valid)
            .min(fields.bank_name.validation.min, fields.bank_name.errors.min)
            .max(fields.bank_name.validation.max, fields.bank_name.errors.max),
        bank_branch_name: yup
            .string()
            .trim()
            .required(fields.bank_branch_name.errors.required)
            .matches(
                /^[a-zA-Z0-9&.,()/\-\s]+$/,
                fields.bank_branch_name.errors.valid,
            )
            .min(
                fields.bank_branch_name.validation.min,
                fields.bank_branch_name.errors.min,
            )
            .max(
                fields.bank_branch_name.validation.max,
                fields.bank_branch_name.errors.max,
            ),
        bank_branch_city: yup
            .string()
            .trim()
            .required(fields.bank_branch_city.errors.required)
            .matches(
                /^[a-zA-Z0-9,.'()\-\s]+$/,
                fields.bank_branch_city.errors.valid,
            )
            .min(
                fields.bank_branch_city.validation.min,
                fields.bank_branch_city.errors.min,
            )
            .max(
                fields.bank_branch_city.validation.max,
                fields.bank_branch_city.errors.max,
            ),
        bank_branch_address: yup
            .string()
            .trim()
            .required(fields.bank_branch_address.errors.required)
            .matches(
                /^[a-zA-Z0-9&.,'/()#\-\s]+$/,
                fields.bank_branch_address.errors.valid,
            )
            .min(
                fields.bank_branch_address.validation.min,
                fields.bank_branch_address.errors.min,
            )
            .max(
                fields.bank_branch_address.validation.max,
                fields.bank_branch_address.errors.max,
            ),
    });