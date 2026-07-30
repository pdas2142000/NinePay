export interface accountDetailsType {
    label: string;
    value: string;
    status?: string;
    isCopy?: boolean;
    handleCopy?: (text: string) => void;
}

export interface AccountInfoRowProps {
    item: accountDetailsType;
    showDivider?: boolean;
}