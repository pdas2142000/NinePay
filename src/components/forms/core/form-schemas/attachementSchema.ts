import * as yup from 'yup';
import Formfields from '../formFields.json';

export const AttachementSchema = yup.object().shape({
    photo: yup
        .string()
        .required(Formfields.help_center_attachments.photo.errors.required),
    video: yup
        .string()
        .required(Formfields.help_center_attachments.video.errors.required),
    audio: yup
        .string()
        .required(Formfields.help_center_attachments.audio.errors.required),
});
