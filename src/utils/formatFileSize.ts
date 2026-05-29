export const formatFileSize = (bytes: number): string => {
    if (!bytes) return '0 B';

    if (bytes < 1024) {
        return `${bytes} B`;
    } else if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(2)} KB`;
    } else {
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }
};

export const userID = 'b7128b55-d216-4c3b-9dd4-386bf12c7da6';
