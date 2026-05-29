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
        const responseData = error?.response?.data;
        const statusCode = error?.response?.status;

        /**
         * Handle Internal Server Error
         */
        if (statusCode === 500) {
            showToast('error', 'Server error. Please try again later.');
            return;
        }

        /**
         * First Priority → validationErrors object
         */
        if (
            responseData?.validationErrors &&
            typeof responseData.validationErrors === 'object'
        ) {
            const firstError = Object.values(
                responseData.validationErrors,
            )[0] as string;

            showToast('error', firstError);
            return;
        }

        /**
         * Second Priority → API message
         */
        if (responseData?.message) {
            showToast('error', responseData.message);
            return;
        }

        /**
         * Third Priority → Axios error message
         */
        if (error.message) {
            showToast('error', error.message);
            return;
        }
    }

    /**
     * Fallback error
     */
    showToast('error', defaultMessage);
};
