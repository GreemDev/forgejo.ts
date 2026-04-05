/**
 * Organization represents an organization
 */
export type Organization = {
    avatar_url?: string;
    description?: string;
    email?: string;
    full_name?: string;
    id?: number;
    location?: string;
    name?: string;
    repo_admin_change_team_access?: boolean;
    /**
     * deprecated
     */
    username?: string;
    visibility?: string;
    website?: string;
};
