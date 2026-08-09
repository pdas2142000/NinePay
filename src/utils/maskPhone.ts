export const maskPhoneNumber = (phoneNumber?: string): string => {
    if (!phoneNumber) return '';

    return `${phoneNumber.slice(0, 2)}******${phoneNumber.slice(-2)}`;
};
