import { create } from 'zustand';

export type PaymentStep = 1 | 2 | 3 | 4;
export type Employee = {
    identifier: string;
    name: string;
    employeeId: string;
    phoneNumber?: string;
    role?: string;
    department?: string;
    branch?: string;
};
export type Denomination = { value: number; count: number };
type Review = {
    employee: Employee;
    denominations: Denomination[];
    total: number;
    depositAmount: number;
};
type PaymentServiceState = {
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

const initialState = () => ({
    step: 1 as PaymentStep,
    depositAmount: '',
    employee: null,
    denominations: [],
    review: null,
    verification: null,
});

/** In-memory payment draft, cleared when the user confirms leaving. */
export const usePaymentServiceStore = create<PaymentServiceState>((set) => ({
    ...initialState(),
    setDepositAmount: (depositAmount) =>
        set({ depositAmount, review: null, verification: null }),
    setEmployee: (employee) => set({ ...initialState(), employee }),
    setDenomination: (value, count) =>
        set((state) => {
            if (state.step !== 2 || !Number.isSafeInteger(count) || count < 0)
                return state;
            return {
                denominations: [
                    ...state.denominations.filter(
                        (item) => item.value !== value,
                    ),
                    ...(count ? [{ value, count }] : []),
                ],
                review: null,
                verification: null,
            };
        }),
    clearDenominations: () =>
        set({
            denominations: [],
            review: null,
            verification: null,
        }),
    nextStep: () =>
        set((state) => {
            if (state.step === 1 && state.employee) return { step: 2 };
            if (state.step === 2 && state.employee) {
                const total = state.denominations.reduce(
                    (sum, item) => sum + item.value * item.count,
                    0,
                );
                if (!Number.isSafeInteger(total) || total <= 0) return state;
                const depositAmount = Number(state.depositAmount);
                if (!/^\d+$/.test(state.depositAmount) ||
                    !Number.isSafeInteger(depositAmount) || depositAmount !== total) return state;
                return {
                    step: 3,
                    review: {
                        employee: { ...state.employee },
                        denominations: state.denominations.map((item) => ({
                            ...item,
                        })),
                        total,
                        depositAmount,
                    },
                };
            }
            if (state.step === 3 && state.review)
                return { step: 4, verification: { status: 'pending' } };
            return state;
        }),
    reset: () => set(initialState()),
}));
