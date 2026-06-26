export interface userDetailsType {
    bankDetailsId: string | null;
    businessDetailsId: string | null;
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | null;
    message: string | null;
    userId: string | null;

    accountHolderName: string | null;
    accountNumber: string | null;
    bankName: string | null;
    ifscCode: string | null;
    branchName: string | null;
    branchCity: string | null;
    branchAddress: string | null;

    businessName: string | null;
    businessAddress: string | null;
    businessType: string | null;
    businessRegistrationNumber: string | null;
    gstNumber: string | null;
    panNumber: string | null;
    aadharNumber: string | null;

    state: string | null;
    district: string | null;
    city: string | null;
    pincode: string | null;

    latitude: number | null;
    longitude: number | null;

    isGstRegistered: boolean;
    isShopRegistered: boolean;

    walletSubmissionId: string | null;
}

export type ProfileMenuProps = {
    Data: any;
    title: string;
    isDenger?: boolean;
    setModalType?: any;
    setIsModalVisible?: any;
};

export type LogoutPayload = {
    userId: string;
    userType: string;
    fcmToken: string;
};
