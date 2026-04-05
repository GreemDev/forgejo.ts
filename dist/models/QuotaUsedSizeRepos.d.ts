/**
 * QuotaUsedSizeRepos represents the size-based repository quota usage of a user
 */
export type QuotaUsedSizeRepos = {
    /**
     * Storage size of the user's private repositories
     */
    private?: number;
    /**
     * Storage size of the user's public repositories
     */
    public?: number;
};
