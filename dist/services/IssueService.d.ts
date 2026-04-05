import type { AddTimeOption } from '../models/AddTimeOption';
import type { Attachment } from '../models/Attachment';
import type { Comment } from '../models/Comment';
import type { CreateIssueCommentOption } from '../models/CreateIssueCommentOption';
import type { CreateIssueOption } from '../models/CreateIssueOption';
import type { CreateLabelOption } from '../models/CreateLabelOption';
import type { CreateMilestoneOption } from '../models/CreateMilestoneOption';
import type { DeleteLabelsOption } from '../models/DeleteLabelsOption';
import type { EditAttachmentOptions } from '../models/EditAttachmentOptions';
import type { EditDeadlineOption } from '../models/EditDeadlineOption';
import type { EditIssueCommentOption } from '../models/EditIssueCommentOption';
import type { EditIssueOption } from '../models/EditIssueOption';
import type { EditLabelOption } from '../models/EditLabelOption';
import type { EditMilestoneOption } from '../models/EditMilestoneOption';
import type { EditReactionOption } from '../models/EditReactionOption';
import type { Issue } from '../models/Issue';
import type { IssueDeadline } from '../models/IssueDeadline';
import type { IssueLabelsOption } from '../models/IssueLabelsOption';
import type { IssueMeta } from '../models/IssueMeta';
import type { Label } from '../models/Label';
import type { Milestone } from '../models/Milestone';
import type { Reaction } from '../models/Reaction';
import type { TimelineComment } from '../models/TimelineComment';
import type { TrackedTime } from '../models/TrackedTime';
import type { User } from '../models/User';
import type { WatchInfo } from '../models/WatchInfo';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class IssueService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * Search for issues across the repositories that the user has access to
     * @returns Issue IssueList
     * @throws ApiError
     */
    issueSearchIssues({ state, labels, milestones, q, priorityRepoId, type, since, before, assigned, created, mentioned, reviewRequested, reviewed, owner, team, page, limit, sort, }: {
        /**
         * State of the issue
         */
        state?: 'open' | 'closed' | 'all';
        /**
         * Comma-separated list of label names. Fetch only issues that have any of these labels. Non existent labels are discarded.
         */
        labels?: string;
        /**
         * Comma-separated list of milestone names. Fetch only issues that have any of these milestones. Non existent milestones are discarded.
         */
        milestones?: string;
        /**
         * Search string
         */
        q?: string;
        /**
         * Repository ID to prioritize in the results
         */
        priorityRepoId?: number;
        /**
         * Filter by issue type
         */
        type?: 'issues' | 'pulls';
        /**
         * Only show issues updated after the given time (RFC 3339 format)
         */
        since?: string;
        /**
         * Only show issues updated before the given time (RFC 3339 format)
         */
        before?: string;
        /**
         * Filter issues or pulls assigned to the authenticated user
         */
        assigned?: boolean;
        /**
         * Filter issues or pulls created by the authenticated user
         */
        created?: boolean;
        /**
         * Filter issues or pulls mentioning the authenticated user
         */
        mentioned?: boolean;
        /**
         * Filter pull requests where the authenticated user's review was requested
         */
        reviewRequested?: boolean;
        /**
         * Filter pull requests reviewed by the authenticated user
         */
        reviewed?: boolean;
        /**
         * Filter by repository owner
         */
        owner?: string;
        /**
         * Filter by team (requires organization owner parameter)
         */
        team?: string;
        /**
         * Page number of results to return (1-based)
         */
        page?: number;
        /**
         * Number of items per page
         */
        limit?: number;
        /**
         * Type of sort
         */
        sort?: 'relevance' | 'latest' | 'oldest' | 'recentupdate' | 'leastupdate' | 'mostcomment' | 'leastcomment' | 'nearduedate' | 'farduedate';
    }): CancelablePromise<Array<Issue>>;
    /**
     * List a repository's issues
     * @returns Issue IssueList
     * @throws ApiError
     */
    issueListIssues({ owner, repo, state, labels, q, type, milestones, since, before, createdBy, assignedBy, mentionedBy, page, limit, sort, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * whether issue is open or closed
         */
        state?: 'closed' | 'open' | 'all';
        /**
         * comma separated list of labels. Fetch only issues that have any of this labels. Non existent labels are discarded
         */
        labels?: string;
        /**
         * search string
         */
        q?: string;
        /**
         * filter by type (issues / pulls) if set
         */
        type?: 'issues' | 'pulls';
        /**
         * comma separated list of milestone names or ids. It uses names and fall back to ids. Fetch only issues that have any of this milestones. Non existent milestones are discarded
         */
        milestones?: string;
        /**
         * Only show items updated after the given time. This is a timestamp in RFC 3339 format
         */
        since?: string;
        /**
         * Only show items updated before the given time. This is a timestamp in RFC 3339 format
         */
        before?: string;
        /**
         * Only show items which were created by the given user
         */
        createdBy?: string;
        /**
         * Only show items for which the given user is assigned
         */
        assignedBy?: string;
        /**
         * Only show items in which the given user was mentioned
         */
        mentionedBy?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
        /**
         * Type of sort
         */
        sort?: 'relevance' | 'latest' | 'oldest' | 'recentupdate' | 'leastupdate' | 'mostcomment' | 'leastcomment' | 'nearduedate' | 'farduedate';
    }): CancelablePromise<Array<Issue>>;
    /**
     * Create an issue. If using deadline only the date will be taken into account, and time of day ignored.
     * @returns Issue Issue
     * @throws ApiError
     */
    issueCreateIssue({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateIssueOption;
    }): CancelablePromise<Issue>;
    /**
     * List all comments in a repository
     * @returns Comment CommentList
     * @throws ApiError
     */
    issueGetRepoComments({ owner, repo, since, before, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * if provided, only comments updated since the provided time are returned.
         */
        since?: string;
        /**
         * if provided, only comments updated before the provided time are returned.
         */
        before?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Comment>>;
    /**
     * Get a comment
     * @returns Comment Comment
     * @throws ApiError
     */
    issueGetComment({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment
         */
        id: number;
    }): CancelablePromise<Comment>;
    /**
     * Delete a comment
     * @returns void
     * @throws ApiError
     */
    issueDeleteComment({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of comment to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Edit a comment
     * @returns Comment Comment
     * @throws ApiError
     */
    issueEditComment({ owner, repo, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment to edit
         */
        id: number;
        body?: EditIssueCommentOption;
    }): CancelablePromise<Comment>;
    /**
     * List comment's attachments
     * @returns Attachment AttachmentList
     * @throws ApiError
     */
    issueListIssueCommentAttachments({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment
         */
        id: number;
    }): CancelablePromise<Array<Attachment>>;
    /**
     * Create a comment attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueCreateIssueCommentAttachment({ owner, repo, id, attachment, name, updatedAt, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment
         */
        id: number;
        /**
         * attachment to upload
         */
        attachment: Blob;
        /**
         * name of the attachment
         */
        name?: string;
        /**
         * time of the attachment's creation. This is a timestamp in RFC 3339 format
         */
        updatedAt?: string;
    }): CancelablePromise<Attachment>;
    /**
     * Get a comment attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueGetIssueCommentAttachment({ owner, repo, id, attachmentId, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment
         */
        id: number;
        /**
         * id of the attachment to get
         */
        attachmentId: number;
    }): CancelablePromise<Attachment>;
    /**
     * Delete a comment attachment
     * @returns void
     * @throws ApiError
     */
    issueDeleteIssueCommentAttachment({ owner, repo, id, attachmentId, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment
         */
        id: number;
        /**
         * id of the attachment to delete
         */
        attachmentId: number;
    }): CancelablePromise<void>;
    /**
     * Edit a comment attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueEditIssueCommentAttachment({ owner, repo, id, attachmentId, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment
         */
        id: number;
        /**
         * id of the attachment to edit
         */
        attachmentId: number;
        body?: EditAttachmentOptions;
    }): CancelablePromise<Attachment>;
    /**
     * Get a list of reactions from a comment of an issue
     * @returns Reaction ReactionList
     * @throws ApiError
     */
    issueGetCommentReactions({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment to edit
         */
        id: number;
    }): CancelablePromise<Array<Reaction>>;
    /**
     * Add a reaction to a comment of an issue
     * @returns Reaction Reaction
     * @throws ApiError
     */
    issuePostCommentReaction({ owner, repo, id, content, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment to edit
         */
        id: number;
        content?: EditReactionOption;
    }): CancelablePromise<Reaction>;
    /**
     * Remove a reaction from a comment of an issue
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    issueDeleteCommentReaction({ owner, repo, id, content, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the comment to edit
         */
        id: number;
        content?: EditReactionOption;
    }): CancelablePromise<any>;
    /**
     * Get an issue
     * @returns Issue Issue
     * @throws ApiError
     */
    issueGetIssue({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue to get
         */
        index: number;
    }): CancelablePromise<Issue>;
    /**
     * Delete an issue
     * @returns void
     * @throws ApiError
     */
    issueDelete({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of issue to delete
         */
        index: number;
    }): CancelablePromise<void>;
    /**
     * Edit an issue. If using deadline only the date will be taken into account, and time of day ignored.
     * @returns Issue Issue
     * @throws ApiError
     */
    issueEditIssue({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue to edit
         */
        index: number;
        body?: EditIssueOption;
    }): CancelablePromise<Issue>;
    /**
     * List issue's attachments
     * @returns Attachment AttachmentList
     * @throws ApiError
     */
    issueListIssueAttachments({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
    }): CancelablePromise<Array<Attachment>>;
    /**
     * Create an issue attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueCreateIssueAttachment({ owner, repo, index, attachment, name, updatedAt, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * attachment to upload
         */
        attachment: Blob;
        /**
         * name of the attachment
         */
        name?: string;
        /**
         * time of the attachment's creation. This is a timestamp in RFC 3339 format
         */
        updatedAt?: string;
    }): CancelablePromise<Attachment>;
    /**
     * Get an issue attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueGetIssueAttachment({ owner, repo, index, attachmentId, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * id of the attachment to get
         */
        attachmentId: number;
    }): CancelablePromise<Attachment>;
    /**
     * Delete an issue attachment
     * @returns void
     * @throws ApiError
     */
    issueDeleteIssueAttachment({ owner, repo, index, attachmentId, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * id of the attachment to delete
         */
        attachmentId: number;
    }): CancelablePromise<void>;
    /**
     * Edit an issue attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    issueEditIssueAttachment({ owner, repo, index, attachmentId, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * id of the attachment to edit
         */
        attachmentId: number;
        body?: EditAttachmentOptions;
    }): CancelablePromise<Attachment>;
    /**
     * List issues that are blocked by this issue
     * @returns Issue IssueList
     * @throws ApiError
     */
    issueListBlocks({ owner, repo, index, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Issue>>;
    /**
     * Block the issue given in the body by the issue in path
     * @returns Issue Issue
     * @throws ApiError
     */
    issueCreateIssueBlocking({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: IssueMeta;
    }): CancelablePromise<Issue>;
    /**
     * Unblock the issue given in the body by the issue in path
     * @returns Issue Issue
     * @throws ApiError
     */
    issueRemoveIssueBlocking({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: IssueMeta;
    }): CancelablePromise<Issue>;
    /**
     * List all comments on an issue
     * @returns Comment CommentList
     * @throws ApiError
     */
    issueGetComments({ owner, repo, index, since, before, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * if provided, only comments updated since the specified time are returned.
         */
        since?: string;
        /**
         * if provided, only comments updated before the provided time are returned.
         */
        before?: string;
    }): CancelablePromise<Array<Comment>>;
    /**
     * Add a comment to an issue
     * @returns Comment Comment
     * @throws ApiError
     */
    issueCreateComment({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: CreateIssueCommentOption;
    }): CancelablePromise<Comment>;
    /**
     * @deprecated
     * Delete a comment
     * @returns void
     * @throws ApiError
     */
    issueDeleteCommentDeprecated({ owner, repo, index, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * this parameter is ignored
         */
        index: number;
        /**
         * id of comment to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * @deprecated
     * Edit a comment
     * @returns Comment Comment
     * @throws ApiError
     */
    issueEditCommentDeprecated({ owner, repo, index, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * this parameter is ignored
         */
        index: number;
        /**
         * id of the comment to edit
         */
        id: number;
        body?: EditIssueCommentOption;
    }): CancelablePromise<Comment>;
    /**
     * Set an issue deadline. If set to null, the deadline is deleted. If using deadline only the date will be taken into account, and time of day ignored.
     * @returns IssueDeadline IssueDeadline
     * @throws ApiError
     */
    issueEditIssueDeadline({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue to create or update a deadline on
         */
        index: number;
        body?: EditDeadlineOption;
    }): CancelablePromise<IssueDeadline>;
    /**
     * List an issue's dependencies, i.e all issues that block this issue.
     * @returns Issue IssueList
     * @throws ApiError
     */
    issueListIssueDependencies({ owner, repo, index, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Issue>>;
    /**
     * Make the issue in the url depend on the issue in the form.
     * @returns Issue Issue
     * @throws ApiError
     */
    issueCreateIssueDependencies({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: IssueMeta;
    }): CancelablePromise<Issue>;
    /**
     * Remove an issue dependency
     * @returns Issue Issue
     * @throws ApiError
     */
    issueRemoveIssueDependencies({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: IssueMeta;
    }): CancelablePromise<Issue>;
    /**
     * Get an issue's labels
     * @returns Label LabelList
     * @throws ApiError
     */
    issueGetLabels({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
    }): CancelablePromise<Array<Label>>;
    /**
     * Replace an issue's labels
     * @returns Label LabelList
     * @throws ApiError
     */
    issueReplaceLabels({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: IssueLabelsOption;
    }): CancelablePromise<Array<Label>>;
    /**
     * Add a label to an issue
     * @returns Label LabelList
     * @throws ApiError
     */
    issueAddLabel({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: IssueLabelsOption;
    }): CancelablePromise<Array<Label>>;
    /**
     * Remove all labels from an issue
     * @returns void
     * @throws ApiError
     */
    issueClearLabels({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: DeleteLabelsOption;
    }): CancelablePromise<void>;
    /**
     * Remove a label from an issue
     * @returns void
     * @throws ApiError
     */
    issueRemoveLabel({ owner, repo, index, identifier, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * name or id of the label to remove
         */
        identifier: string;
        body?: DeleteLabelsOption;
    }): CancelablePromise<void>;
    /**
     * Pin an Issue
     * @returns void
     * @throws ApiError
     */
    pinIssue({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of issue to pin
         */
        index: number;
    }): CancelablePromise<void>;
    /**
     * Unpin an Issue
     * @returns void
     * @throws ApiError
     */
    unpinIssue({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of issue to unpin
         */
        index: number;
    }): CancelablePromise<void>;
    /**
     * Moves the Pin to the given Position
     * @returns void
     * @throws ApiError
     */
    moveIssuePin({ owner, repo, index, position, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of issue
         */
        index: number;
        /**
         * the new position
         */
        position: number;
    }): CancelablePromise<void>;
    /**
     * Get a list reactions of an issue
     * @returns Reaction ReactionList
     * @throws ApiError
     */
    issueGetIssueReactions({ owner, repo, index, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Reaction>>;
    /**
     * Add a reaction to an issue
     * @returns Reaction Reaction
     * @throws ApiError
     */
    issuePostIssueReaction({ owner, repo, index, content, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        content?: EditReactionOption;
    }): CancelablePromise<Reaction>;
    /**
     * Remove a reaction from an issue
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    issueDeleteIssueReaction({ owner, repo, index, content, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        content?: EditReactionOption;
    }): CancelablePromise<any>;
    /**
     * Delete an issue's existing stopwatch.
     * @returns void
     * @throws ApiError
     */
    issueDeleteStopWatch({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue to stop the stopwatch on
         */
        index: number;
    }): CancelablePromise<void>;
    /**
     * Start stopwatch on an issue.
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    issueStartStopWatch({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue to create the stopwatch on
         */
        index: number;
    }): CancelablePromise<any>;
    /**
     * Stop an issue's existing stopwatch.
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    issueStopStopWatch({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue to stop the stopwatch on
         */
        index: number;
    }): CancelablePromise<any>;
    /**
     * Get users who subscribed on an issue.
     * @returns User UserList
     * @throws ApiError
     */
    issueSubscriptions({ owner, repo, index, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<User>>;
    /**
     * Check if user is subscribed to an issue
     * @returns WatchInfo WatchInfo
     * @throws ApiError
     */
    issueCheckSubscription({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
    }): CancelablePromise<WatchInfo>;
    /**
     * Subscribe user to issue
     * @returns any Already subscribed
     * @throws ApiError
     */
    issueAddSubscription({ owner, repo, index, user, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * user to subscribe
         */
        user: string;
    }): CancelablePromise<any>;
    /**
     * Unsubscribe user from issue
     * @returns any Already unsubscribed
     * @throws ApiError
     */
    issueDeleteSubscription({ owner, repo, index, user, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * user witch unsubscribe
         */
        user: string;
    }): CancelablePromise<any>;
    /**
     * List all comments and events on an issue
     * @returns TimelineComment TimelineList
     * @throws ApiError
     */
    issueGetCommentsAndTimeline({ owner, repo, index, since, page, limit, before, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * if provided, only comments updated since the specified time are returned.
         */
        since?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
        /**
         * if provided, only comments updated before the provided time are returned.
         */
        before?: string;
    }): CancelablePromise<Array<TimelineComment>>;
    /**
     * List an issue's tracked times
     * @returns TrackedTime TrackedTimeList
     * @throws ApiError
     */
    issueTrackedTimes({ owner, repo, index, user, since, before, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * optional filter by user (available for issue managers)
         */
        user?: string;
        /**
         * Only show times updated after the given time. This is a timestamp in RFC 3339 format
         */
        since?: string;
        /**
         * Only show times updated before the given time. This is a timestamp in RFC 3339 format
         */
        before?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<TrackedTime>>;
    /**
     * Add tracked time to a issue
     * @returns TrackedTime TrackedTime
     * @throws ApiError
     */
    issueAddTime({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        body?: AddTimeOption;
    }): CancelablePromise<TrackedTime>;
    /**
     * Reset a tracked time of an issue
     * @returns void
     * @throws ApiError
     */
    issueResetTime({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue to add tracked time to
         */
        index: number;
    }): CancelablePromise<void>;
    /**
     * Delete specific tracked time
     * @returns void
     * @throws ApiError
     */
    issueDeleteTime({ owner, repo, index, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the issue
         */
        index: number;
        /**
         * id of time to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Get all of a repository's labels
     * @returns Label LabelList
     * @throws ApiError
     */
    issueListLabels({ owner, repo, sort, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * Specifies the sorting method: mostissues, leastissues, or reversealphabetically.
         */
        sort?: 'mostissues' | 'leastissues' | 'reversealphabetically';
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Label>>;
    /**
     * Create a label
     * @returns Label Label
     * @throws ApiError
     */
    issueCreateLabel({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateLabelOption;
    }): CancelablePromise<Label>;
    /**
     * Get a single label
     * @returns Label Label
     * @throws ApiError
     */
    issueGetLabel({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the label to get
         */
        id: number;
    }): CancelablePromise<Label>;
    /**
     * Delete a label
     * @returns void
     * @throws ApiError
     */
    issueDeleteLabel({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the label to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Update a label
     * @returns Label Label
     * @throws ApiError
     */
    issueEditLabel({ owner, repo, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the label to edit
         */
        id: number;
        body?: EditLabelOption;
    }): CancelablePromise<Label>;
    /**
     * Get all of a repository's opened milestones
     * @returns Milestone MilestoneList
     * @throws ApiError
     */
    issueGetMilestonesList({ owner, repo, state, name, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * Milestone state, Recognized values are open, closed and all. Defaults to "open"
         */
        state?: string;
        /**
         * filter by milestone name
         */
        name?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Milestone>>;
    /**
     * Create a milestone
     * @returns Milestone Milestone
     * @throws ApiError
     */
    issueCreateMilestone({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateMilestoneOption;
    }): CancelablePromise<Milestone>;
    /**
     * Get a milestone
     * @returns Milestone Milestone
     * @throws ApiError
     */
    issueGetMilestone({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * the milestone to get, identified by ID and if not available by name
         */
        id: number;
    }): CancelablePromise<Milestone>;
    /**
     * Delete a milestone
     * @returns void
     * @throws ApiError
     */
    issueDeleteMilestone({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * the milestone to delete, identified by ID and if not available by name
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Update a milestone
     * @returns Milestone Milestone
     * @throws ApiError
     */
    issueEditMilestone({ owner, repo, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * the milestone to edit, identified by ID and if not available by name
         */
        id: number;
        body?: EditMilestoneOption;
    }): CancelablePromise<Milestone>;
}
