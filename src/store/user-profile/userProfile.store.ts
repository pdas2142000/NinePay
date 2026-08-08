import { create } from 'zustand';

export interface UserProfile {
    active: boolean;
    activePackageId: string | null;
    adharNumber?: string;
    city: string;
    createdAt: string;
    declarationAccepted: boolean;
    displayId: string | null;
    email: string;
    fullAddress: string;
    fullName: string;
    gstin: string | null;
    kycId: string;
    kycStatus: string;
    onboardedBy: string | null;
    panNumber: string;
    phone: string;
    pincode: string;
    registrationStatus: string;
    role: string;
    state: string;
    updatedAt: string;
    userId: string;
}

type UserProfileState = {
    user: UserProfile | null;
    setUser: (user: UserProfile) => void;
    updateUser: (changes: Partial<UserProfile>) => void;
    clearUser: () => void;
};

/** Stores the currently reviewed user profile for document and KYC flows. */
export const useUserProfileStore = create<UserProfileState>((set) => ({
    user: null,

    /** Replaces the profile with the latest user record returned by the API. */
    setUser: (user) => set({ user }),

    /** Merges a partial API update only when a profile is already loaded. */
    updateUser: (changes) => set((state) => (
        state.user ? { user: { ...state.user, ...changes } } : state
    )),

    /** Removes the profile when leaving the document-review flow. */
    clearUser: () => set({ user: null }),
}));
