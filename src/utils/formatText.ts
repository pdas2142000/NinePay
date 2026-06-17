export const formatText = (text?: string) =>
    text
        ?.toLowerCase()
        .replace(/_/g, ' ')
        .replace(/^./, (char) => char.toUpperCase()) ?? '';