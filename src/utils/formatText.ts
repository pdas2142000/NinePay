export const formatText = (text?: string) =>
    text
        ?.toLowerCase()
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase()) ?? '';
