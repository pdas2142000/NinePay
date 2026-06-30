import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

export const useScreenFocus = (onFocus: () => void) => {
    useFocusEffect(
        useCallback(() => {
            onFocus();
        }, [onFocus]),
    );
};
