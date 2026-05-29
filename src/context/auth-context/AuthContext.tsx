import React, { createContext, useContext, useEffect, useState } from 'react';

import {
    GetAuthUser,
    RemoveAuthUser,
    SetAuthUser,
} from '../../storage/auth.storage';

type LoginPayload = {
    token: string;
    user: any;
};

type AuthContextType = {
    token: string | null;
    user: any;
    isLoading: boolean;

    login: (data: LoginPayload) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

type Props = {
    children: React.ReactNode;
};

export const AuthProvider: React.FC<Props> = ({ children }) => {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<any>(null);

    const [isLoading, setIsLoading] = useState(true);

    const login = async (data: LoginPayload) => {
        setToken(data.token);
        setUser(data.user);

        await SetAuthUser(data.token, data.user);
    };

    const logout = async () => {
        setToken(null);
        setUser(null);

        await RemoveAuthUser();
    };

    const restoreUser = async () => {
        try {
            const data = await GetAuthUser();

            if (data) {
                setToken(data.token);
                setUser(data.user);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        restoreUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                isLoading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }

    return context;
};
