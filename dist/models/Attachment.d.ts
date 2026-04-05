/**
 * Attachment a generic attachment
 */
export type Attachment = {
    browser_download_url?: string;
    created_at?: string;
    download_count?: number;
    id?: number;
    name?: string;
    size?: number;
    type?: Attachment.type;
    uuid?: string;
};
export declare namespace Attachment {
    enum type {
        ATTACHMENT = "attachment",
        EXTERNAL = "external"
    }
}
