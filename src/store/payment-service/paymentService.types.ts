export type PaymentStep = 1 | 2 | 3 | 4;

export type Employee = {
    identifier?: string;
    activeImageUrl: string;
    clientCode: string;
    clientId: string;
    clientName: string;
    companyCode: string;
    companyName: string;
    createdAt: string;
    districtName: string;
    email: string;
    fullAddress: string;
    mobileNumber: string;
    pincode: string;
    remark: string;
    shopName: string;
    stateName: string;
    status: string;
    updatedAt: string;
};

export type Denomination = { value: number; count: number };

export type Review = {
    employee: Employee;
    denominations: Denomination[];
    total: number;
    depositAmount: number;
};

export type PaymentServiceState = {
    step: PaymentStep;
    depositAmount: string;
    setDepositAmount: (depositAmount: string) => void;
    employee: Employee | null;
    denominations: Denomination[];
    review: Review | null;
    verification: { status: 'pending' } | null;
    setEmployee: (employee: Employee) => void;
    setDenomination: (value: number, count: number) => void;
    clearDenominations: () => void;
    nextStep: () => void;
    reset: () => void;
};
