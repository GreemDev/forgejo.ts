/**
 * CreateReleaseOption options when creating a release
 */
export type CreateReleaseOption = {
    body?: string;
    draft?: boolean;
    hide_archive_links?: boolean;
    name?: string;
    prerelease?: boolean;
    tag_name: string;
    target_commitish?: string;
};
