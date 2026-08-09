import {
    pick,
    type DocumentPickerResponse,
    type PredefinedFileTypes,
} from '@react-native-documents/picker';

type PickDocumentProps = {
    type: PredefinedFileTypes[];
};

export const pickDocument = async ({
    type,
}: PickDocumentProps): Promise<DocumentPickerResponse | null> => {
    try {
        const [file] = await pick({
            type,
        });

        return file;
    } catch {
        return null;
    }
};
