import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthData {
    username: string;
    password: string;
    sessionId: string;
    phoneNumber: string;
    resendTime: number;
}

interface AuthOtpContextType {
    authData: AuthData;

    setAuthData: React.Dispatch<React.SetStateAction<AuthData>>;

    clearAuthData: () => void;
}

const initialAuthData: AuthData = {
    username: '',
    password: '',
    sessionId: '',
    phoneNumber: '',
    resendTime: 0,
};

const AuthOtpContext = createContext<AuthOtpContextType | null>(null);

interface AuthOtpProviderProps {
    children: ReactNode;
}

export const AuthOtpProvider: React.FC<AuthOtpProviderProps> = ({
    children,
}) => {
    const [authData, setAuthData] = useState<AuthData>(initialAuthData);

    const clearAuthData = () => {
        setAuthData(initialAuthData);
    };

    return (
        <AuthOtpContext.Provider
            value={{
                authData,
                setAuthData,
                clearAuthData,
            }}
        >
            {children}
        </AuthOtpContext.Provider>
    );
};

export const useAuthOtpContext = () => {
    const context = useContext(AuthOtpContext);

    if (!context) {
        throw new Error(
            'useAuthOtpContext must be used inside AuthOtpProvider',
        );
    }

    return context;
};
