import { jwtDecode } from 'jwt-decode';

/**
 * JWT token payload type
 */
type JwtPayload = {
    /**
     * Expiration time (UNIX timestamp in seconds)
     *
     * Example:
     * 1779969297
     */
    exp: number;
};

/**
 * Check whether JWT access token is expired
 * or will expire within next 60 seconds.
 *
 * Why 60 seconds buffer?
 * ----------------------
 * Prevent API failure while request is in progress.
 *
 * Example:
 * - Token expires in 10 seconds
 * - API request takes 15 seconds
 * - Server returns 401 Unauthorized
 *
 * So we refresh token early before actual expiry.
 *
 * @param token - JWT access token
 *
 * @returns
 * true  -> Token expired / invalid / expiring soon
 * false -> Token still valid
 */
export const isTokenExpired = (token: string): boolean => {
    try {
        /**
         * Decode JWT token
         *
         * Example decoded token:
         * {
         *   exp: 1779969297,
         *   email: 'test@gmail.com'
         * }
         */
        const decoded = jwtDecode<JwtPayload>(token);

        /**
         * Current time in seconds
         *
         * Date.now() returns milliseconds
         * JWT exp uses seconds
         *
         * Example:
         * Date.now() => 1748500000000
         * After divide => 1748500000
         */
        const currentTime = Date.now() / 1000;

        /**
         * Check token expiry
         *
         * Logic:
         * If token expiry time is less than
         * current time + 60 sec buffer,
         * then treat token as expired.
         *
         * Example:
         * currentTime = 1000
         * exp         = 1050
         *
         * 1050 < 1060 => true
         */
        return decoded.exp < currentTime + 60;
    } catch {
        /**
         * If token decoding fails,
         * treat token as expired.
         *
         * Possible reasons:
         * - Invalid token
         * - Empty token
         * - Corrupted token
         * - Wrong token format
         */
        return true;
    }
};
