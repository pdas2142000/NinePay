import React, { createContext, useContext, useEffect, useState } from 'react';

import {
    GetAuthUser,
    RemoveAuthUser,
    SetAuthUser,
} from '../../storage/auth.storage';
import { jwtDecode } from 'jwt-decode';
import { setApiToken } from '../../services/config/api';

type LoginPayload = {
    token: string;
    user: any;
};

export type DecodedUser = {
    'cognito:groups': string[];
    'custom:user_id': string;
    'cognito:username': string;

    name: string;
    phone_number: string;
    email: string;
};

type AuthContextType = {
    token: string | null;
    user: any;
    isLoading: boolean;
    userId: string | null;

    login: (data: LoginPayload) => Promise<void>;
    logout: () => Promise<void>;
    extractUserData: () => DecodedUser | null;
    Role: string | undefined;
};

const AuthContext = createContext<AuthContextType | null>(null);

type Props = {
    children: React.ReactNode;
};

export const AuthProvider: React.FC<Props> = ({ children }) => {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    const extractUserData = (): DecodedUser | null => {
        if (!user?.idToken) {
            return null;
        }

        try {
            const decoded = jwtDecode<DecodedUser>(user.idToken);

            return {
                'cognito:groups': decoded['cognito:groups'],
                'custom:user_id': decoded['custom:user_id'],
                'cognito:username': decoded['cognito:username'],
                name: decoded.name,
                phone_number: decoded.phone_number,
                email: decoded.email,
            };
        } catch (error) {
            console.log('Token decode error:', error);
            return null;
        }
    };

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

    useEffect(() => {
        if (token) {
            setApiToken(token);
        }
    }, [token]);

    const userId = extractUserData()?.['custom:user_id'] || '';
    const Role = extractUserData()?.['cognito:groups']?.[0];

    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                isLoading,
                login,
                logout,
                extractUserData,
                userId,
                Role,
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
