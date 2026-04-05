/**
 * TagProtection represents a tag protection
 */
export type TagProtection = {
    created_at?: string;
    id?: number;
    name_pattern?: string;
    updated_at?: string;
    whitelist_teams?: Array<string>;
    whitelist_usernames?: Array<string>;
};
