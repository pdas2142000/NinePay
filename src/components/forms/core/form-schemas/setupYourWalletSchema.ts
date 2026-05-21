import * as yup from 'yup';
import Formfields from '../formFields.json';
import { SetupYourWalletFormValue } from '../../../../models/content-models/setupYourWallet';

export const SetupYourWalletSchema: yup.ObjectSchema<SetupYourWalletFormValue> =
    yup.object({
        business_name: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.business_name.errors.required)
            .matches(
                /^[a-zA-Z0-9&.,'()/\s-]+$/,
                Formfields.Setup_Wallet.business_name.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.business_name.validation.min,
                Formfields.Setup_Wallet.business_name.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.business_name.validation.max,
                Formfields.Setup_Wallet.business_name.errors.max,
            ),

        business_address: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.business_address.errors.required)
            .matches(
                /^[a-zA-Z0-9&.,'/()#-\s]+$/,
                Formfields.Setup_Wallet.business_address.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.business_address.validation.min,
                Formfields.Setup_Wallet.business_address.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.business_address.validation.max,
                Formfields.Setup_Wallet.business_address.errors.max,
            ),
        business_type: yup
            .string()
            .required(Formfields.Setup_Wallet.business_type.errors.required)
            .matches(
                /^[a-zA-Z&()-\s]+$/,
                Formfields.Setup_Wallet.business_type.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.business_type.validation.min,
                Formfields.Setup_Wallet.business_type.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.business_type.validation.max,
                Formfields.Setup_Wallet.business_type.errors.max,
            ),
        business_registration_number: yup
            .string()
            .required(
                Formfields.Setup_Wallet.business_registration_number.errors
                    .required,
            )
            .matches(
                /^[a-zA-Z0-9/-]+$/,
                Formfields.Setup_Wallet.business_registration_number.errors
                    .valid,
            )
            .min(
                Formfields.Setup_Wallet.business_registration_number.validation
                    .min,
                Formfields.Setup_Wallet.business_registration_number.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.business_registration_number.validation
                    .max,
                Formfields.Setup_Wallet.business_registration_number.errors.max,
            ),
        gstin: yup
            .string()
            .trim()
            .nullable()
            .notRequired()
            .transform((value) => (value === '' ? null : value))
            .matches(/^(|[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][A-Z0-9]{3})$/, {
                message: Formfields.Setup_Wallet.gstin.errors.valid,
            })
            .max(
                Formfields.Setup_Wallet.gstin.validation.max,
                Formfields.Setup_Wallet.gstin.errors.max,
            ),
        district: yup
            .string()
            .required(Formfields.Setup_Wallet.district.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
                Formfields.Setup_Wallet.district.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.district.validation.min,
                Formfields.Setup_Wallet.district.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.district.validation.max,
                Formfields.Setup_Wallet.district.errors.max,
            ),
        state: yup
            .string()
            .required(Formfields.Setup_Wallet.state.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
                Formfields.Setup_Wallet.state.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.state.validation.min,
                Formfields.Setup_Wallet.state.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.state.validation.max,
                Formfields.Setup_Wallet.state.errors.max,
            ),
        city: yup
            .string()
            .required(Formfields.Setup_Wallet.city.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
                Formfields.Setup_Wallet.city.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.city.validation.min,
                Formfields.Setup_Wallet.city.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.city.validation.max,
                Formfields.Setup_Wallet.city.errors.max,
            ),
        pan_number: yup
            .string()
            .required(Formfields.Setup_Wallet.pan_number.errors.required)
            .transform((value) => value?.toUpperCase().replace(/\s/g, ''))
            .matches(
                new RegExp(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/),
                Formfields.Setup_Wallet.pan_number.errors.valid,
            )
            .length(
                Formfields.Setup_Wallet.pan_number.validation.max,
                Formfields.Setup_Wallet.pan_number.errors.max,
            ),
        aadhaar_number: yup
            .string()
            .required(Formfields.Setup_Wallet.aadhaar_number.errors.required)
            .matches(
                new RegExp(/^[0-9]{12}$/),
                Formfields.Setup_Wallet.aadhaar_number.errors.valid,
            )
            .length(
                Formfields.Setup_Wallet.aadhaar_number.validation.max,
                Formfields.Setup_Wallet.aadhaar_number.errors.max,
            ),
        account_name: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.account_name.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z.\s]+$/),
                Formfields.Setup_Wallet.account_name.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.account_name.validation.min,
                Formfields.Setup_Wallet.account_name.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.account_name.validation.max,
                Formfields.Setup_Wallet.account_name.errors.max,
            ),
        account_number: yup
            .string()
            .required(Formfields.Setup_Wallet.account_number.errors.required)
            .matches(
                new RegExp(/^[0-9]{8,20}$/),
                Formfields.Setup_Wallet.account_number.errors.valid,
            )
            .length(
                Formfields.Setup_Wallet.account_number.validation.max,
                Formfields.Setup_Wallet.account_number.errors.max,
            ),
        bank_name: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.bank_name.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
                Formfields.Setup_Wallet.bank_name.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.bank_name.validation.min,
                Formfields.Setup_Wallet.bank_name.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.bank_name.validation.max,
                Formfields.Setup_Wallet.bank_name.errors.max,
            ),
        ifsc_code: yup
            .string()
            .required(Formfields.Setup_Wallet.ifsc_code.errors.required)
            .transform((value) => value?.toUpperCase().replace(/\s/g, ''))
            .matches(
                new RegExp(/^[A-Z]{4}0[A-Z0-9]{6}$/),
                Formfields.Setup_Wallet.ifsc_code.errors.valid,
            )
            .length(
                Formfields.Setup_Wallet.ifsc_code.validation.max,
                Formfields.Setup_Wallet.ifsc_code.errors.max,
            ),
        branch_name: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.branch_name.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z0-9&.,()/-\s]+$/),
                Formfields.Setup_Wallet.branch_name.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.branch_name.validation.min,
                Formfields.Setup_Wallet.branch_name.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.branch_name.validation.max,
                Formfields.Setup_Wallet.branch_name.errors.max,
            ),
        branch_city: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.branch_city.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
                Formfields.Setup_Wallet.branch_city.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.branch_city.validation.min,
                Formfields.Setup_Wallet.branch_city.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.branch_city.validation.max,
                Formfields.Setup_Wallet.branch_city.errors.max,
            ),
        branch_address: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.branch_address.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z0-9&.,'()/\s-]+$/),
                Formfields.Setup_Wallet.branch_address.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.branch_address.validation.min,
                Formfields.Setup_Wallet.branch_address.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.branch_address.validation.max,
                Formfields.Setup_Wallet.branch_address.errors.max,
            ),
    });
