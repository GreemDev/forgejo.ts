/**
 * EditTagProtectionOption options for editing a tag protection
 */
export type EditTagProtectionOption = {
    name_pattern?: string;
    whitelist_teams?: Array<string>;
    whitelist_usernames?: Array<string>;
};
