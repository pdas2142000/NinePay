/** Stable cache keys for user and document review data. */
export const detailsKeys = {
    location: (pincode: string) => ['location', pincode] as const,
    documents: (userId: string) => ['user_documents', userId] as const,
    userInformation: (userId: string) => ['user_information', userId] as const,
    singleDocument: (id: string, apiType?: string) =>
        ['single_document', id, apiType] as const,
};
