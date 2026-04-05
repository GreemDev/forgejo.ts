/**
 * CreateTagProtectionOption options for creating a tag protection
 */
export type CreateTagProtectionOption = {
    name_pattern?: string;
    whitelist_teams?: Array<string>;
    whitelist_usernames?: Array<string>;
};
