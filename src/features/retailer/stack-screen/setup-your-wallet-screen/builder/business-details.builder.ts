/**React Imports */
import { KeyboardTypeOptions } from 'react-native';

/**Library */
import { Control } from 'react-hook-form';

/**Local Import */
import {
    BusinessDetailsBuilderItem,
    SetupYourWalletFormValue,
} from '../model/setupYourWallet.model';

/**Icons */
import PasswordIcon from '@svgs/password.svg';

export const BusinessAddressDetailsBuilder = (
    control: Control<SetupYourWalletFormValue>,
): BusinessDetailsBuilderItem[] => {
    return [
        {
            name: 'business_name',
            parent: 'Setup_Wallet',
            type: 'text',
            label: true,
            required: true,
            control: control,
            placeholder: true,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
        {
            name: 'business_address',
            parent: 'Setup_Wallet',
            type: 'text',
            label: true,
            required: true,
            control: control,
            placeholder: true,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
        {
            name: 'trade_license_number',
            parent: 'Setup_Wallet',
            type: 'text',
            label: true,
            required: true,
            control: control,
            placeholder: true,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
        {
            name: 'pincode',
            parent: 'Setup_Wallet',
            type: 'text',
            label: true,
            required: true,
            placeholder: true,
            control: control,
            Icon: PasswordIcon,
            size: 18,
            keyboardType: 'number-pad',
            length: 6,
        },
        {
            name: 'district',
            parent: 'Setup_Wallet',
            type: 'text',
            label: true,
            required: true,
            control: control,
            placeholder: true,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
        {
            name: 'state',
            parent: 'Setup_Wallet',
            type: 'text',
            label: true,
            required: true,
            control: control,
            placeholder: true,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
        {
            name: 'city',
            parent: 'Setup_Wallet',
            type: 'text',
            label: true,
            required: true,
            control: control,
            placeholder: true,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
    ];
};

export const BusinessGstBuilder = (
    control: Control<SetupYourWalletFormValue>,
): BusinessDetailsBuilderItem[] => {
    return [
        {
            name: 'gstin',
            parent: 'Setup_Wallet',
            type: 'text',
            label: true,
            control: control,
            placeholder: true,
            isVeifyBtnShow: true,
            keyboardType: 'default' as KeyboardTypeOptions,
            Icon: PasswordIcon,
            size: 18,
        },
    ];
};
