import { useShallow } from 'zustand/shallow';
import { useAuthSessionStore } from './authSession.store';

/**
 * Selects the session values used by screens while preventing unrelated store
 * updates from re-rendering them.
 */
export const useAuth = () =>
    useAuthSessionStore(
        useShallow((state) => {
            const decodedUser = state.extractUserData();

            return {
                token: state.token,
                user: state.user,
                isLoading: state.isLoading,
                userId: decodedUser?.['custom:user_id'] ?? '',
                Role: decodedUser?.['cognito:groups']?.[0],
                login: state.login,
                logout: state.logout,
                extractUserData: state.extractUserData,
                phone_number: decodedUser?.phone_number,
            };
        }),
    );
