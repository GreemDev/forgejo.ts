/**
 * Email an email address belonging to a user
 */
export type Email = {
    email?: string;
    primary?: boolean;
    user_id?: number;
    username?: string;
    verified?: boolean;
};
