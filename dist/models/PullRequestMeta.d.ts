/**
 * PullRequestMeta PR info if an issue is a PR
 */
export type PullRequestMeta = {
    draft?: boolean;
    html_url?: string;
    merged?: boolean;
    merged_at?: string;
};
