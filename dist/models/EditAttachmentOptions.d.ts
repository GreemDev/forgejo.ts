/**
 * EditAttachmentOptions options for editing attachments
 */
export type EditAttachmentOptions = {
    /**
     * (Can only be set if existing attachment is of external type)
     */
    browser_download_url?: string;
    name?: string;
};
