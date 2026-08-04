import dayjs from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import utc from 'dayjs/plugin/utc';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(advancedFormat);
dayjs.extend(utc);
dayjs.extend(customParseFormat);

export const formatDate = (date?: string, format: string = 'DD MMM YYYY') => {
    if (!date) return '';

    return dayjs.utc(date).local().format(format);
};

export const formatDateRange = (startDate?: string, endDate?: string) => {
    if (!startDate) return '';

    if (!endDate) {
        return formatDate(startDate);
    }

    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
};

export const dateFormatter = (date: string, format: string): string => {
    return dayjs(date, 'DD-MM-YYYY').format(format);
};

export const timeFormatter = (dateString: string): string => {
    return dayjs(dateString).format('hh:mm A');
};
