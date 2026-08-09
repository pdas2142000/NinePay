import { useShallow } from 'zustand/shallow';
import { useUserProfileStore } from './userProfile.store';

/** Selects profile-review data and actions without requiring a context provider. */
export const useUserProfile = () =>
    useUserProfileStore(useShallow((state) => ({
        user: state.user,
        setUser: state.setUser,
        updateUser: state.updateUser,
        clearUser: state.clearUser,
    })));
