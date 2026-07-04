export type DetailsType = 'MY_DETAILS' | 'SHOP_DETAILS';
export interface DetailsToggleOption<T extends string> {
    label: string;
    value: T;
}
