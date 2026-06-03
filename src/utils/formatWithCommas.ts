export const formatWithCommas = (value: number | string): string => {
    if (value === null || value === undefined || value === '') {
        return '0.00';
    }

    return Number(value).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};
