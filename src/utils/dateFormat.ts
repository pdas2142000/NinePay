import dayjs from 'dayjs';

export const formatDate = (date?: string, format: string = 'DD MMM YYYY') => {
    if (!date) return '';

    return dayjs(date).format(format);
};

export const formatDateRange = (startDate?: string, endDate?: string) => {
    if (!startDate) return '';

    if (!endDate) {
        return formatDate(startDate);
    }

    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
};
