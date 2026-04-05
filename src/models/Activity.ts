/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Comment } from './Comment';
import type { Repository } from './Repository';
import type { User } from './User';
export type Activity = {
    act_user?: User;
    act_user_id?: number;
    comment?: Comment;
    comment_id?: number;
    content?: string;
    created?: string;
    id?: number;
    is_private?: boolean;
    /**
     * the type of action
     */
    op_type?: Activity.op_type;
    ref_name?: string;
    repo?: Repository;
    repo_id?: number;
    user_id?: number;
};
export namespace Activity {
    /**
     * the type of action
     */
    export enum op_type {
        CREATE_REPO = 'create_repo',
        RENAME_REPO = 'rename_repo',
        STAR_REPO = 'star_repo',
        WATCH_REPO = 'watch_repo',
        COMMIT_REPO = 'commit_repo',
        CREATE_ISSUE = 'create_issue',
        CREATE_PULL_REQUEST = 'create_pull_request',
        TRANSFER_REPO = 'transfer_repo',
        PUSH_TAG = 'push_tag',
        COMMENT_ISSUE = 'comment_issue',
        MERGE_PULL_REQUEST = 'merge_pull_request',
        CLOSE_ISSUE = 'close_issue',
        REOPEN_ISSUE = 'reopen_issue',
        CLOSE_PULL_REQUEST = 'close_pull_request',
        REOPEN_PULL_REQUEST = 'reopen_pull_request',
        DELETE_TAG = 'delete_tag',
        DELETE_BRANCH = 'delete_branch',
        MIRROR_SYNC_PUSH = 'mirror_sync_push',
        MIRROR_SYNC_CREATE = 'mirror_sync_create',
        MIRROR_SYNC_DELETE = 'mirror_sync_delete',
        APPROVE_PULL_REQUEST = 'approve_pull_request',
        REJECT_PULL_REQUEST = 'reject_pull_request',
        COMMENT_PULL = 'comment_pull',
        PUBLISH_RELEASE = 'publish_release',
        PULL_REVIEW_DISMISSED = 'pull_review_dismissed',
        PULL_REQUEST_READY_FOR_REVIEW = 'pull_request_ready_for_review',
        AUTO_MERGE_PULL_REQUEST = 'auto_merge_pull_request',
    }
}

