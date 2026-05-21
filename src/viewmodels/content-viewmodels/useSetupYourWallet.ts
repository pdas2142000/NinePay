import { useForm } from 'react-hook-form';
import {
    ReviewWalletItem,
    SetupYourWalletFormValue,
} from '../../models/content-models/setupYourWallet';
import { yupResolver } from '@hookform/resolvers/yup';
import { SetupYourWalletSchema } from '../../components/forms/core/form-schemas/setupYourWalletSchema';
import { useState } from 'react';

const useSetupYourWallet = () => {
    const [showWalletModal, setShowWalletModal] = useState<boolean>(false);
    const [walletData, setWalletData] = useState<ReviewWalletItem[]>();

    const { control, handleSubmit } = useForm<SetupYourWalletFormValue>({
        resolver: yupResolver(SetupYourWalletSchema), // form validation
        mode: 'onChange', // form validation
    });

    const ReviewWalletData = (data: SetupYourWalletFormValue) => [
        {
            label: 'Business Name',
            value: data?.business_name || '---',
        },
        {
            label: 'Business Address',
            value: data?.business_address || '---',
        },
        {
            label: 'Business Type',
            value: data?.business_type || '---',
        },
        {
            label: 'Business Registration Number',
            value: data?.business_registration_number || '---',
        },
        ...(data?.gstin
            ? [
                  {
                      label: 'GSTIN',
                      value: data.gstin,
                  },
              ]
            : []),
        {
            label: 'District',
            value: data?.district || '---',
        },
        {
            label: 'State',
            value: data?.state || '---',
        },
        {
            label: 'City',
            value: data?.city || '---',
        },
        {
            label: 'PAN Number',
            value: data?.pan_number || '---',
        },
        {
            label: 'Aadhaar Number',
            value: data?.aadhaar_number || '---',
        },
        {
            label: 'Account Name',
            value: data?.account_name || '---',
        },
        {
            label: 'Account Number',
            value: data?.account_number || '---',
        },
        {
            label: 'Bank Name',
            value: data?.bank_name || '---',
        },
        {
            label: 'IFSC Code',
            value: data?.ifsc_code || '---',
        },
        {
            label: 'Branch Name',
            value: data?.branch_name || '---',
        },
        {
            label: 'Branch City',
            value: data?.branch_city || '---',
        },
        {
            label: 'Branch Address',
            value: data?.branch_address || '---',
        },
    ];

    const openModal = (data: SetupYourWalletFormValue) => {
        setWalletData(ReviewWalletData(data));
        setShowWalletModal(true);
    };

    const onSubmit = async (data: SetupYourWalletFormValue) => {
        openModal(data);
        console.log('object', data);
    };

    const onWalletModalClose = () => {
        setShowWalletModal(false);
    };

    return {
        control,
        handleSubmit,
        onSubmit,
        showWalletModal,
        setShowWalletModal,
        onWalletModalClose,
        walletData,
    };
};
export default useSetupYourWallet;
