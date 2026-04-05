/**
 * EditOrgOption options for editing an organization
 */
export type EditOrgOption = {
    description?: string;
    email?: string;
    full_name?: string;
    location?: string;
    repo_admin_change_team_access?: boolean;
    /**
     * possible values are `public`, `limited` or `private`
     */
    visibility?: EditOrgOption.visibility;
    website?: string;
};
export declare namespace EditOrgOption {
    /**
     * possible values are `public`, `limited` or `private`
     */
    enum visibility {
        PUBLIC = "public",
        LIMITED = "limited",
        PRIVATE = "private"
    }
}
