/**
 * CommitAffectedFiles store information about files affected by the commit
 */
export type CommitAffectedFiles = {
    filename?: string;
    status?: string;
};
