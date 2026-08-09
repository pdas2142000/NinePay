import { create } from 'zustand';

export type ToastType = 'success' | 'error' | 'info';

type ToastState = {
    toast: {
        visible: boolean;
        type: ToastType;
        message: string;
    };
    showToast: (type: ToastType, message: string) => void;
    hideToast: () => void;
};

let dismissTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * Stores the single global toast message. A module-level timer ensures a new
 * toast replaces the previous auto-dismiss timer instead of closing early.
 */
export const useToastStore = create<ToastState>((set) => ({
    toast: {
        visible: false,
        type: 'success',
        message: '',
    },

    /** Shows a toast and automatically hides it after the standard delay. */
    showToast: (type, message) => {
        if (dismissTimer) {
            clearTimeout(dismissTimer);
        }

        set({ toast: { visible: true, type, message } });
        dismissTimer = setTimeout(() => {
            set((state) => ({
                toast: { ...state.toast, visible: false },
            }));
        }, 1700);
    },

    /** Hides the visible toast immediately without altering its last message. */
    hideToast: () =>
        set((state) => ({
            toast: { ...state.toast, visible: false },
        })),
}));
