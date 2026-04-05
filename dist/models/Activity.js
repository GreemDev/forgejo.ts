"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Activity = void 0;
var Activity;
(function (Activity) {
    /**
     * the type of action
     */
    let op_type;
    (function (op_type) {
        op_type["CREATE_REPO"] = "create_repo";
        op_type["RENAME_REPO"] = "rename_repo";
        op_type["STAR_REPO"] = "star_repo";
        op_type["WATCH_REPO"] = "watch_repo";
        op_type["COMMIT_REPO"] = "commit_repo";
        op_type["CREATE_ISSUE"] = "create_issue";
        op_type["CREATE_PULL_REQUEST"] = "create_pull_request";
        op_type["TRANSFER_REPO"] = "transfer_repo";
        op_type["PUSH_TAG"] = "push_tag";
        op_type["COMMENT_ISSUE"] = "comment_issue";
        op_type["MERGE_PULL_REQUEST"] = "merge_pull_request";
        op_type["CLOSE_ISSUE"] = "close_issue";
        op_type["REOPEN_ISSUE"] = "reopen_issue";
        op_type["CLOSE_PULL_REQUEST"] = "close_pull_request";
        op_type["REOPEN_PULL_REQUEST"] = "reopen_pull_request";
        op_type["DELETE_TAG"] = "delete_tag";
        op_type["DELETE_BRANCH"] = "delete_branch";
        op_type["MIRROR_SYNC_PUSH"] = "mirror_sync_push";
        op_type["MIRROR_SYNC_CREATE"] = "mirror_sync_create";
        op_type["MIRROR_SYNC_DELETE"] = "mirror_sync_delete";
        op_type["APPROVE_PULL_REQUEST"] = "approve_pull_request";
        op_type["REJECT_PULL_REQUEST"] = "reject_pull_request";
        op_type["COMMENT_PULL"] = "comment_pull";
        op_type["PUBLISH_RELEASE"] = "publish_release";
        op_type["PULL_REVIEW_DISMISSED"] = "pull_review_dismissed";
        op_type["PULL_REQUEST_READY_FOR_REVIEW"] = "pull_request_ready_for_review";
        op_type["AUTO_MERGE_PULL_REQUEST"] = "auto_merge_pull_request";
    })(op_type = Activity.op_type || (Activity.op_type = {}));
})(Activity || (exports.Activity = Activity = {}));
