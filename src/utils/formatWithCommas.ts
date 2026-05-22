export const formatWithCommas = (value: number | string): string => {
    if (value === null || value === undefined || value === '') {
        return '0';
    }

    return Number(value).toLocaleString('en-IN');
};
