import axios from 'axios';

type ShowToastType = (
    type: 'success' | 'error' | 'info',
    message: string,
) => void;

export const handleApiError = (
    error: unknown,
    showToast: ShowToastType,
    defaultMessage = 'Something went wrong',
) => {
    const responseData = axios.isAxiosError(error)
        ? error.response?.data
        : error && typeof error === 'object'
        ? (error as Record<string, unknown>)
        : undefined;

    if (axios.isAxiosError(error)) {
        const statusCode = error.response?.status;

        if (statusCode === 500) {
            showToast('error', 'Something went wrong. Please try again.');
            return;
        }

        if (statusCode === 409) {
            showToast(
                'error',
                'Mobile number or Email ID already exists. Please try again.',
            );
            return;
        }
    }

    if (responseData && typeof responseData === 'object') {
        const apiError = responseData as Record<string, unknown>;

        if (apiError.fields && typeof apiError.fields === 'object') {
            const firstFieldError = Object.values(
                apiError.fields as Record<string, unknown>,
            ).find((value) => typeof value === 'string');

            if (typeof firstFieldError === 'string') {
                showToast('error', firstFieldError);
                return;
            }
        }

        if (
            apiError.validationErrors &&
            typeof apiError.validationErrors === 'object'
        ) {
            const firstError = Object.values(
                apiError.validationErrors as Record<string, unknown>,
            ).find((value) => typeof value === 'string');

            if (typeof firstError === 'string') {
                showToast('error', firstError);
                return;
            }
        }

        const fieldError = Object.entries(apiError).find(
            ([key, value]) =>
                key !== 'error' &&
                key !== 'message' &&
                typeof value === 'string',
        )?.[1];

        if (typeof fieldError === 'string') {
            showToast('error', fieldError);
            return;
        }

        const apiMessage = apiError.message ?? apiError.error;
        if (typeof apiMessage === 'string') {
            showToast('error', apiMessage);
            return;
        }
    }

    showToast('error', defaultMessage);
};
