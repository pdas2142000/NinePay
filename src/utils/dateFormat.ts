import dayjs from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';

dayjs.extend(advancedFormat);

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

export const dateFormatter = (dateString: string): string => {
    return dayjs(dateString).format('Do MMMM YYYY');
};

export const timeFormatter = (dateString: string): string => {
    return dayjs(dateString).format('hh:mm A');
};
