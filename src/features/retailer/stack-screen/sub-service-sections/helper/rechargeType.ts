const DTH_OPERATOR_CODES = ['DTV', 'ADT', 'VDTV', 'SUND', 'TSKY'];

export const isDthRecharge = (subServiceCode: string): boolean =>
    DTH_OPERATOR_CODES.includes(subServiceCode.trim().toUpperCase());
