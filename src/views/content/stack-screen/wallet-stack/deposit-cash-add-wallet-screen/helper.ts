export interface BankAccount {
    companyBankAccountId: string;
    bankLogoUrl: string;
    qrCodeUrl: string;
    bankName: string;
    branchName: string;
    accountHolderName: string;
    accountNumber: string;
    ifscCode: string;
    upiId: string;
    accountType: 'SAVINGS' | 'CURRENT';
    isPrimary: boolean;
}

export const AllBank: BankAccount[] = [
    {
        companyBankAccountId: '8a1b2c3d-4567-4890-abcd-123456789001',
        bankLogoUrl:
            'https://static.vecteezy.com/system/resources/previews/020/190/428/non_2x/hdfc-logo-hdfc-icon-free-free-vector.jpg',
        qrCodeUrl: '',
        bankName: 'HDFC Bank',
        branchName: 'Park Street Branch',
        accountHolderName: 'NinePay Technologies Pvt Ltd',
        accountNumber: '50200012345678',
        ifscCode: 'HDFC0001234',
        upiId: 'ninepay@hdfc',
        accountType: 'SAVINGS',
        isPrimary: true,
    },
    {
        companyBankAccountId: '8a1b2c3d-4567-4890-abcd-123456789002',
        bankLogoUrl:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8ijKOY1PeO-EDXppbj7pp5tgrmhvFbuO7q6n5mxA_LCe6HZGFMjmmrBc&s=10',
        qrCodeUrl: '',
        bankName: 'State Bank of India',
        branchName: 'Salt Lake Branch',
        accountHolderName: 'NinePay Technologies Pvt Ltd',
        accountNumber: '12345678901234',
        ifscCode: 'SBIN0004567',
        upiId: 'ninepay@sbi',
        accountType: 'CURRENT',
        isPrimary: false,
    },
    {
        companyBankAccountId: '8a1b2c3d-4567-4890-abcd-123456789003',
        bankLogoUrl:
            'https://i.pinimg.com/736x/ff/d5/31/ffd531a6a78464512a97848e14506738.jpg',
        qrCodeUrl: '',
        bankName: 'ICICI Bank',
        branchName: 'Ballygunge Branch',
        accountHolderName: 'NinePay Technologies Pvt Ltd',
        accountNumber: '65432109876543',
        ifscCode: 'ICIC0007890',
        upiId: 'ninepay@icici',
        accountType: 'SAVINGS',
        isPrimary: false,
    },
    {
        companyBankAccountId: '8a1b2c3d-4567-4890-abcd-123456789004',
        bankLogoUrl:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXtfK27IssfsA1jHQ8h02lp45nvd31gR3cya9uicxljHe5oLtQJw6o4Io&s=10',
        qrCodeUrl: '',
        bankName: 'Axis Bank',
        branchName: 'New Town Branch',
        accountHolderName: 'NinePay Technologies Pvt Ltd',
        accountNumber: '91002001234567',
        ifscCode: 'UTIB0002345',
        upiId: 'ninepay@axis',
        accountType: 'CURRENT',
        isPrimary: false,
    },
    {
        companyBankAccountId: '8a1b2c3d-4567-4890-abcd-123456789005',
        bankLogoUrl:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2Tit1TwCodZ-tfFg9dryAGfQ79IbdfQNh-_kRfjRs-OBIOW-JB1VHVUs&s=10',
        qrCodeUrl: '',
        bankName: 'Kotak Mahindra Bank',
        branchName: 'Howrah Branch',
        accountHolderName: 'NinePay Technologies Pvt Ltd',
        accountNumber: '56789012345678',
        ifscCode: 'KKBK0005678',
        upiId: 'ninepay@kotak',
        accountType: 'SAVINGS',
        isPrimary: false,
    },
];
