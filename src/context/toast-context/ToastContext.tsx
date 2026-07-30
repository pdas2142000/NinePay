/** React Imports */
import React, { createContext, useContext, useState, ReactNode } from 'react';

/** Types */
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

/** Context */
const ToastContext = createContext<ToastContextType | undefined>(undefined);

/** Main Export */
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

/** Hook */
export const useToast = () => {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error('useToast must be used inside ToastProvider');
    }

    return context;
};