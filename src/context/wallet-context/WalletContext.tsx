import React, { createContext, useCallback, useContext, useState } from 'react';
import { WalletDetailsResponse } from './type';

interface WalletContextType {
    walletDetails: WalletDetailsResponse | null;
    setWalletDetails: (data: WalletDetailsResponse | null) => void;
    clearWalletDetails: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [walletDetails, setWalletState] =
        useState<WalletDetailsResponse | null>(null);

    const setWalletDetails = useCallback(
        (data: WalletDetailsResponse | null) => {
            setWalletState((prev) => {
                // prevent update if same reference
                if (prev === data) {
                    return prev;
                }

                return data;
            });
        },
        [],
    );

    const clearWalletDetails = () => {
        setWalletDetails(null);
    };

    return (
        <WalletContext.Provider
            value={{
                walletDetails,
                setWalletDetails,
                clearWalletDetails,
            }}
        >
            {children}
        </WalletContext.Provider>
    );
};

export const useWallet = () => {
    const context = useContext(WalletContext);

    if (!context) {
        throw new Error('useWallet must be used within WalletProvider');
    }

    return context;
};
