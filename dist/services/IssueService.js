"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IssueService = void 0;
class IssueService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * Search for issues across the repositories that the user has access to
     * @returns Issue IssueList
     * @throws ApiError
     */
    issueSearchIssues({ state = 'open', labels, milestones, q, priorityRepoId, type, since, before, assigned = false, created = false, mentioned = false, reviewRequested = false, reviewed = false, owner, team, page = 1, limit, sort = 'latest', }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/issues/search',
            query: {
                'state': state,
                'labels': labels,
                'milestones': milestones,
                'q': q,
                'priority_repo_id': priorityRepoId,
                'type': type,
                'since': since,
                'before': before,
                'assigned': assigned,
                'created': created,
                'mentioned': mentioned,
                'review_requested': reviewRequested,
                'reviewed': reviewed,
                'owner': owner,
                'team': team,
                'page': page,
                'limit': limit,
                'sort': sort,
            },
            errors: {
                400: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List a repository's issues
     * @returns Issue IssueList
     * @throws ApiError
     */
    issueListIssues({ owner, repo, state, labels, q, type, milestones, since, before, createdBy, assignedBy, mentionedBy, page, limit, sort = 'latest', }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'state': state,
                'labels': labels,
                'q': q,
                'type': type,
                'milestones': milestones,
                'since': since,
                'before': before,
                'created_by': createdBy,
                'assigned_by': assignedBy,
                'mentioned_by': mentionedBy,
                'page': page,
                'limit': limit,
                'sort': sort,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create an issue. If using deadline only the date will be taken into account, and time of day ignored.
     * @returns Issue Issue
     * @throws ApiError
     */
    issueCreateIssue({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                412: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * List all comments in a repository
     * @returns Comment CommentList
     * @throws ApiError
     */
    issueGetRepoComments({ owner, repo, since, before, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/comments',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'since': since,
                'before': before,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * Get a comment
     * @returns Comment Comment
     * @throws ApiError
     */
    issueGetComment({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/comments/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * Delete a comment
     * @returns void
     * @throws ApiError
     */
    issueDeleteComment({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/comments/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * Edit a comment
     * @returns Comment Comment
     * @throws ApiError
     */
    issueEditComment({ owner, repo, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/issues/comments/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * List comment's attachments
     * @returns Attachment AttachmentList
     * @throws ApiError
     */
    issueListIssueCommentAttachments({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/comments/{id}/assets',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                404: `APIError is error format response`,
            },
        });
    }
    /**
     * Create a comment attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueCreateIssueCommentAttachment({ owner, repo, id, attachment, name, updatedAt, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/comments/{id}/assets',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            query: {
                'name': name,
                'updated_at': updatedAt,
            },
            formData: {
                'attachment': attachment,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APIError is error format response`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get a comment attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueGetIssueCommentAttachment({ owner, repo, id, attachmentId, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/comments/{id}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
                'attachment_id': attachmentId,
            },
            errors: {
                404: `APIError is error format response`,
            },
        });
    }
    /**
     * Delete a comment attachment
     * @returns void
     * @throws ApiError
     */
    issueDeleteIssueCommentAttachment({ owner, repo, id, attachmentId, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/comments/{id}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
                'attachment_id': attachmentId,
            },
            errors: {
                404: `APIError is error format response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Edit a comment attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueEditIssueCommentAttachment({ owner, repo, id, attachmentId, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/issues/comments/{id}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
                'attachment_id': attachmentId,
            },
            body: body,
            errors: {
                404: `APIError is error format response`,
                413: `QuotaExceeded`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get a list of reactions from a comment of an issue
     * @returns Reaction ReactionList
     * @throws ApiError
     */
    issueGetCommentReactions({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/comments/{id}/reactions',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a reaction to a comment of an issue
     * @returns Reaction Reaction
     * @throws ApiError
     */
    issuePostCommentReaction({ owner, repo, id, content, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/comments/{id}/reactions',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            body: content,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove a reaction from a comment of an issue
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    issueDeleteCommentReaction({ owner, repo, id, content, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/comments/{id}/reactions',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            body: content,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get an issue
     * @returns Issue Issue
     * @throws ApiError
     */
    issueGetIssue({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete an issue
     * @returns void
     * @throws ApiError
     */
    issueDelete({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Edit an issue. If using deadline only the date will be taken into account, and time of day ignored.
     * @returns Issue Issue
     * @throws ApiError
     */
    issueEditIssue({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/issues/{index}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                412: `APIError is error format response`,
            },
        });
    }
    /**
     * List issue's attachments
     * @returns Attachment AttachmentList
     * @throws ApiError
     */
    issueListIssueAttachments({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/assets',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                404: `APIError is error format response`,
            },
        });
    }
    /**
     * Create an issue attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueCreateIssueAttachment({ owner, repo, index, attachment, name, updatedAt, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/assets',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'name': name,
                'updated_at': updatedAt,
            },
            formData: {
                'attachment': attachment,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APIError is error format response`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get an issue attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueGetIssueAttachment({ owner, repo, index, attachmentId, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'attachment_id': attachmentId,
            },
            errors: {
                404: `APIError is error format response`,
            },
        });
    }
    /**
     * Delete an issue attachment
     * @returns void
     * @throws ApiError
     */
    issueDeleteIssueAttachment({ owner, repo, index, attachmentId, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'attachment_id': attachmentId,
            },
            errors: {
                404: `APIError is error format response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Edit an issue attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueEditIssueAttachment({ owner, repo, index, attachmentId, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/issues/{index}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'attachment_id': attachmentId,
            },
            body: body,
            errors: {
                404: `APIError is error format response`,
                413: `QuotaExceeded`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * List issues that are blocked by this issue
     * @returns Issue IssueList
     * @throws ApiError
     */
    issueListBlocks({ owner, repo, index, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/blocks',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Block the issue given in the body by the issue in path
     * @returns Issue Issue
     * @throws ApiError
     */
    issueCreateIssueBlocking({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/blocks',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                404: `the issue does not exist`,
            },
        });
    }
    /**
     * Unblock the issue given in the body by the issue in path
     * @returns Issue Issue
     * @throws ApiError
     */
    issueRemoveIssueBlocking({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/blocks',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List all comments on an issue
     * @returns Comment CommentList
     * @throws ApiError
     */
    issueGetComments({ owner, repo, index, since, before, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/comments',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'since': since,
                'before': before,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * Add a comment to an issue
     * @returns Comment Comment
     * @throws ApiError
     */
    issueCreateComment({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/comments',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * @deprecated
     * Delete a comment
     * @returns void
     * @throws ApiError
     */
    issueDeleteCommentDeprecated({ owner, repo, index, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/comments/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * @deprecated
     * Edit a comment
     * @returns Comment Comment
     * @throws ApiError
     */
    issueEditCommentDeprecated({ owner, repo, index, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/issues/{index}/comments/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * Set an issue deadline. If set to null, the deadline is deleted. If using deadline only the date will be taken into account, and time of day ignored.
     * @returns IssueDeadline IssueDeadline
     * @throws ApiError
     */
    issueEditIssueDeadline({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/deadline',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List an issue's dependencies, i.e all issues that block this issue.
     * @returns Issue IssueList
     * @throws ApiError
     */
    issueListIssueDependencies({ owner, repo, index, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/dependencies',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Make the issue in the url depend on the issue in the form.
     * @returns Issue Issue
     * @throws ApiError
     */
    issueCreateIssueDependencies({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/dependencies',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                404: `the issue does not exist`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Remove an issue dependency
     * @returns Issue Issue
     * @throws ApiError
     */
    issueRemoveIssueDependencies({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/dependencies',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get an issue's labels
     * @returns Label LabelList
     * @throws ApiError
     */
    issueGetLabels({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/labels',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Replace an issue's labels
     * @returns Label LabelList
     * @throws ApiError
     */
    issueReplaceLabels({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/issues/{index}/labels',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a label to an issue
     * @returns Label LabelList
     * @throws ApiError
     */
    issueAddLabel({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/labels',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove all labels from an issue
     * @returns void
     * @throws ApiError
     */
    issueClearLabels({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/labels',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove a label from an issue
     * @returns void
     * @throws ApiError
     */
    issueRemoveLabel({ owner, repo, index, identifier, body, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/labels/{identifier}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'identifier': identifier,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Pin an Issue
     * @returns void
     * @throws ApiError
     */
    pinIssue({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/pin',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Unpin an Issue
     * @returns void
     * @throws ApiError
     */
    unpinIssue({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/pin',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Moves the Pin to the given Position
     * @returns void
     * @throws ApiError
     */
    moveIssuePin({ owner, repo, index, position, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/issues/{index}/pin/{position}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'position': position,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a list reactions of an issue
     * @returns Reaction ReactionList
     * @throws ApiError
     */
    issueGetIssueReactions({ owner, repo, index, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/reactions',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a reaction to an issue
     * @returns Reaction Reaction
     * @throws ApiError
     */
    issuePostIssueReaction({ owner, repo, index, content, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/reactions',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: content,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove a reaction from an issue
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    issueDeleteIssueReaction({ owner, repo, index, content, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/reactions',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: content,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete an issue's existing stopwatch.
     * @returns void
     * @throws ApiError
     */
    issueDeleteStopWatch({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/stopwatch/delete',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                403: `Not repo writer, user does not have rights to toggle stopwatch`,
                404: `APINotFound is a not found error response`,
                409: `Cannot cancel a non existent stopwatch`,
            },
        });
    }
    /**
     * Start stopwatch on an issue.
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    issueStartStopWatch({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/stopwatch/start',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                403: `Not repo writer, user does not have rights to toggle stopwatch`,
                404: `APINotFound is a not found error response`,
                409: `Cannot start a stopwatch again if it already exists`,
            },
        });
    }
    /**
     * Stop an issue's existing stopwatch.
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    issueStopStopWatch({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/stopwatch/stop',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                403: `Not repo writer, user does not have rights to toggle stopwatch`,
                404: `APINotFound is a not found error response`,
                409: `Cannot stop a non existent stopwatch`,
            },
        });
    }
    /**
     * Get users who subscribed on an issue.
     * @returns User UserList
     * @throws ApiError
     */
    issueSubscriptions({ owner, repo, index, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/subscriptions',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Check if user is subscribed to an issue
     * @returns WatchInfo WatchInfo
     * @throws ApiError
     */
    issueCheckSubscription({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/subscriptions/check',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Subscribe user to issue
     * @returns any Already subscribed
     * @throws ApiError
     */
    issueAddSubscription({ owner, repo, index, user, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/issues/{index}/subscriptions/{user}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'user': user,
            },
            errors: {
                304: `User can only subscribe itself if he is no admin`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Unsubscribe user from issue
     * @returns any Already unsubscribed
     * @throws ApiError
     */
    issueDeleteSubscription({ owner, repo, index, user, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/subscriptions/{user}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'user': user,
            },
            errors: {
                304: `User can only subscribe itself if he is no admin`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List all comments and events on an issue
     * @returns TimelineComment TimelineList
     * @throws ApiError
     */
    issueGetCommentsAndTimeline({ owner, repo, index, since, page, limit, before, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/timeline',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'since': since,
                'page': page,
                'limit': limit,
                'before': before,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
                500: `APIInternalServerError is an error that is raised when an internal server error occurs`,
            },
        });
    }
    /**
     * List an issue's tracked times
     * @returns TrackedTime TrackedTimeList
     * @throws ApiError
     */
    issueTrackedTimes({ owner, repo, index, user, since, before, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/{index}/times',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'user': user,
                'since': since,
                'before': before,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add tracked time to a issue
     * @returns TrackedTime TrackedTime
     * @throws ApiError
     */
    issueAddTime({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/issues/{index}/times',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Reset a tracked time of an issue
     * @returns void
     * @throws ApiError
     */
    issueResetTime({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/times',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete specific tracked time
     * @returns void
     * @throws ApiError
     */
    issueDeleteTime({ owner, repo, index, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/issues/{index}/times/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get all of a repository's labels
     * @returns Label LabelList
     * @throws ApiError
     */
    issueListLabels({ owner, repo, sort, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/labels',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'sort': sort,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create a label
     * @returns Label Label
     * @throws ApiError
     */
    issueCreateLabel({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/labels',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a single label
     * @returns Label Label
     * @throws ApiError
     */
    issueGetLabel({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/labels/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a label
     * @returns void
     * @throws ApiError
     */
    issueDeleteLabel({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/labels/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update a label
     * @returns Label Label
     * @throws ApiError
     */
    issueEditLabel({ owner, repo, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/labels/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get all of a repository's opened milestones
     * @returns Milestone MilestoneList
     * @throws ApiError
     */
    issueGetMilestonesList({ owner, repo, state, name, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/milestones',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'state': state,
                'name': name,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create a milestone
     * @returns Milestone Milestone
     * @throws ApiError
     */
    issueCreateMilestone({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/milestones',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a milestone
     * @returns Milestone Milestone
     * @throws ApiError
     */
    issueGetMilestone({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/milestones/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a milestone
     * @returns void
     * @throws ApiError
     */
    issueDeleteMilestone({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/milestones/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update a milestone
     * @returns Milestone Milestone
     * @throws ApiError
     */
    issueEditMilestone({ owner, repo, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/milestones/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
}
exports.IssueService = IssueService;
