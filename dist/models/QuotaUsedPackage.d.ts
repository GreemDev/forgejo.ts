/**
 * QuotaUsedPackage represents a package counting towards a user's quota
 */
export type QuotaUsedPackage = {
    /**
     * HTML URL to the package version
     */
    html_url?: string;
    /**
     * Name of the package
     */
    name?: string;
    /**
     * Size of the package version
     */
    size?: number;
    /**
     * Type of the package
     */
    type?: string;
    /**
     * Version of the package
     */
    version?: string;
};
