import { useShallow } from 'zustand/shallow';
import { useToastStore } from './toast.store';

/** Selects toast state and actions for screens and the global AppToast component. */
export const useToast = () =>
    useToastStore(
        useShallow((state) => ({
            /** Reuses the stable store object until toast data actually changes. */
            toast: state.toast,
            showToast: state.showToast,
            hideToast: state.hideToast,
        })),
    );
 