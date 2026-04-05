/**
 * SyncForkInfo information about syncing a fork
 */
export type SyncForkInfo = {
    allowed?: boolean;
    base_commit?: string;
    commits_behind?: number;
    fork_commit?: string;
};
