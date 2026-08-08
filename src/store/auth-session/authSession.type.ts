/** Decoded identity fields read from the authenticated user's ID token. */
export type DecodedUser = {
    'cognito:groups': string[];
    'custom:user_id': string;
    'cognito:username': string;
    name: string;
    phone_number: string;
    email: string;
};

/** Data required to persist a successful authenticated session. */
export type LoginPayload = {
    token: string;
    user: unknown;
};
