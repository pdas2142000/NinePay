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
    if (axios.isAxiosError(error)) {
        showToast('error', error?.response?.data?.message || defaultMessage);
        return;
    }

    showToast('error', defaultMessage);
};
