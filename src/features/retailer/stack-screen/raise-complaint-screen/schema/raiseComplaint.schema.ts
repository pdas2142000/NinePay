/**Library */
import * as yup from 'yup';

/**Local Imports */
import Formfields from '@core/forms/formFields.json';

const fields = Formfields.Raise_Complaint;

export const RaiseComplaintSchema = yup.object({
    complaint_type: yup
        .string()
        .required(fields.complaint_type.errors.required),
    transaction_ref_id: yup
        .string()
        .trim()
        .required(fields.transaction_ref_id.errors.required)
        .min(
            fields.transaction_ref_id.validation.min,
            fields.transaction_ref_id.errors.min,
        )
        .max(
            fields.transaction_ref_id.validation.max,
            fields.transaction_ref_id.errors.max,
        ),
    complaint_disposition: yup
        .string()
        .required(fields.complaint_disposition.errors.required),
    complaint_description: yup
        .string()
        .trim()
        .required(fields.complaint_description.errors.required)
        .min(
            fields.complaint_description.validation.min,
            fields.complaint_description.errors.min,
        )
        .max(
            fields.complaint_description.validation.max,
            fields.complaint_description.errors.max,
        ),
});
