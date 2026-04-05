/**
 * QuotaUsedSizeAssetsAttachments represents the size-based attachment quota usage of a user
 */
export type QuotaUsedSizeAssetsAttachments = {
    /**
     * Storage size used for the user's issue & comment attachments
     */
    issues?: number;
    /**
     * Storage size used for the user's release attachments
     */
    releases?: number;
};
