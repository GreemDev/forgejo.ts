/**
 * ChangedFile store information about files affected by the pull request
 */
export type ChangedFile = {
    additions?: number;
    changes?: number;
    contents_url?: string;
    deletions?: number;
    filename?: string;
    html_url?: string;
    previous_filename?: string;
    raw_url?: string;
    status?: string;
};
