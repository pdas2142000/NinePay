// context/UserProfileContext.tsx

import React, {
    createContext,
    useContext,
    useMemo,
    useState,
    ReactNode,
} from 'react';

export interface UserProfile {
    active: boolean;
    activePackageId: string | null;

    adharNumber: string;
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

interface UserProfileContextType {
    user: UserProfile | null;
    setUser: (data: UserProfile) => void;
    updateUser: (data: Partial<UserProfile>) => void;
    clearUser: () => void;
}

const UserProfileContext = createContext<UserProfileContextType | undefined>(
    undefined,
);

interface Props {
    children: ReactNode;
}

export const UserProfileProvider: React.FC<Props> = ({ children }) => {
    const [user, setUserState] = useState<UserProfile | null>(null);

    const setUser = (data: UserProfile) => {
        setUserState(data);
    };

    const updateUser = (data: Partial<UserProfile>) => {
        setUserState((prev) => {
            if (!prev) return prev;

            return {
                ...prev,
                ...data,
            };
        });
    };

    const clearUser = () => {
        setUserState(null);
    };

    const value = useMemo(
        () => ({
            user,
            setUser,
            updateUser,
            clearUser,
        }),
        [user],
    );

    return (
        <UserProfileContext.Provider value={value}>
            {children}
        </UserProfileContext.Provider>
    );
};

export const useUserProfile = () => {
    const context = useContext(UserProfileContext);

    if (!context) {
        throw new Error(
            'useUserProfile must be used within UserProfileProvider',
        );
    }

    return context;
};
