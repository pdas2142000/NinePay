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
    const [isWalletFormFill, setIsWalletFormFill] = useState<boolean>(false);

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

    const onWalletModalClose = () => {
        setShowWalletModal(false);
    };

    const openModal = (data: SetupYourWalletFormValue) => {
        setWalletData(ReviewWalletData(data));
        setShowWalletModal(true);
    };

    const onSubmit = async (data: SetupYourWalletFormValue) => {
        try {
            setIsWalletFormFill(true);

            console.log('Final Submit:', data);

            // API CALL HERE

            setShowWalletModal(false);
        } catch (error) {
            console.log('Submit Error:', error);
        }
    };

    // useEffect(() => {
    //     setValue('business_name', 'sdasdfasdf');
    //     setValue('aadhaar_number', '859674596545');
    //     setValue('account_name', 'afasdfasd');
    //     setValue('account_number', 'setValue');
    //     setValue('bank_name', 'dfasdfasd');
    //     setValue('branch_address', 'dfasdfasd');
    //     setValue('branch_city', 'dfasdfasd');
    //     setValue('ifsc_code', 'sbin0000002');
    //     setValue('branch_name', 'sadfasdf');
    //     setValue('pan_number', 'jhgfs5478g');
    //     setValue('city', 'fasdsfs');
    //     setValue('district', 'fasdsfs');
    //     setValue('state', 'fasdsfs');
    //     setValue('business_registration_number', 'sadfasd');
    //     setValue('business_type', 'sadfasd');
    //     setValue('business_type', 'sadfasd');
    //     setValue('business_address', 'sadfasd');
    // }, [setValue]);

    const headerContent = isWalletFormFill
        ? {
              title: 'Upload wallet documents',
              subText:
                  'Upload the required documents to complete your wallet activation request.',
          }
        : {
              title: 'Setup your wallet',
              subText:
                  'Complete the form below to request activation of your wallet account.',
          };

    return {
        control,
        handleSubmit,
        onSubmit,
        showWalletModal,
        setShowWalletModal,
        onWalletModalClose,
        walletData,
        isWalletFormFill,
        headerContent,
        openModal,
    };
};
export default useSetupYourWallet;
