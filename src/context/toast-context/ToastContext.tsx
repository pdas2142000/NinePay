import React, { createContext, useContext, useState, ReactNode } from 'react';

type ToastType = 'success' | 'error' | 'info';

interface ToastState {
    visible: boolean;
    type: ToastType;
    message: string;
}

interface ToastContextType {
    showToast: (type: ToastType, message: string) => void;
    hideToast: () => void;
    toast: ToastState;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
    const [toast, setToast] = useState<ToastState>({
        visible: false,
        type: 'success',
        message: '',
    });

    const hideToast = () => {
        setToast((prev) => ({
            ...prev,
            visible: false,
        }));
    };

    const showToast = (type: ToastType, message: string) => {
        setToast({
            visible: true,
            type,
            message,
        });

        setTimeout(() => {
            hideToast();
        }, 1700);
    };

    return (
        <ToastContext.Provider
            value={{
                showToast,
                hideToast,
                toast,
            }}
        >
            {children}
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error('useToast must be used inside ToastProvider');
    }

    return context;
};
