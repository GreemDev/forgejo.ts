import type { ActionRun } from '../models/ActionRun';
import type { ActionRunJob } from '../models/ActionRunJob';
import type { ActionTaskResponse } from '../models/ActionTaskResponse';
import type { ActionVariable } from '../models/ActionVariable';
import type { Activity } from '../models/Activity';
import type { AddCollaboratorOption } from '../models/AddCollaboratorOption';
import type { AnnotatedTag } from '../models/AnnotatedTag';
import type { Attachment } from '../models/Attachment';
import type { Branch } from '../models/Branch';
import type { BranchProtection } from '../models/BranchProtection';
import type { ChangedFile } from '../models/ChangedFile';
import type { ChangeFilesOptions } from '../models/ChangeFilesOptions';
import type { CombinedStatus } from '../models/CombinedStatus';
import type { Commit } from '../models/Commit';
import type { CommitStatus } from '../models/CommitStatus';
import type { Compare } from '../models/Compare';
import type { ContentsResponse } from '../models/ContentsResponse';
import type { CreateBranchProtectionOption } from '../models/CreateBranchProtectionOption';
import type { CreateBranchRepoOption } from '../models/CreateBranchRepoOption';
import type { CreateFileOptions } from '../models/CreateFileOptions';
import type { CreateForkOption } from '../models/CreateForkOption';
import type { CreateHookOption } from '../models/CreateHookOption';
import type { CreateKeyOption } from '../models/CreateKeyOption';
import type { CreateOrUpdateSecretOption } from '../models/CreateOrUpdateSecretOption';
import type { CreatePullRequestOption } from '../models/CreatePullRequestOption';
import type { CreatePullReviewComment } from '../models/CreatePullReviewComment';
import type { CreatePullReviewOptions } from '../models/CreatePullReviewOptions';
import type { CreatePushMirrorOption } from '../models/CreatePushMirrorOption';
import type { CreateReleaseOption } from '../models/CreateReleaseOption';
import type { CreateRepoOption } from '../models/CreateRepoOption';
import type { CreateStatusOption } from '../models/CreateStatusOption';
import type { CreateTagOption } from '../models/CreateTagOption';
import type { CreateTagProtectionOption } from '../models/CreateTagProtectionOption';
import type { CreateVariableOption } from '../models/CreateVariableOption';
import type { CreateWikiPageOptions } from '../models/CreateWikiPageOptions';
import type { DeleteFileOptions } from '../models/DeleteFileOptions';
import type { DeployKey } from '../models/DeployKey';
import type { DismissPullReviewOptions } from '../models/DismissPullReviewOptions';
import type { DispatchWorkflowOption } from '../models/DispatchWorkflowOption';
import type { DispatchWorkflowRun } from '../models/DispatchWorkflowRun';
import type { EditAttachmentOptions } from '../models/EditAttachmentOptions';
import type { EditBranchProtectionOption } from '../models/EditBranchProtectionOption';
import type { EditGitHookOption } from '../models/EditGitHookOption';
import type { EditHookOption } from '../models/EditHookOption';
import type { EditPullRequestOption } from '../models/EditPullRequestOption';
import type { EditReleaseOption } from '../models/EditReleaseOption';
import type { EditRepoOption } from '../models/EditRepoOption';
import type { EditTagProtectionOption } from '../models/EditTagProtectionOption';
import type { FileDeleteResponse } from '../models/FileDeleteResponse';
import type { FileResponse } from '../models/FileResponse';
import type { FilesResponse } from '../models/FilesResponse';
import type { GenerateRepoOption } from '../models/GenerateRepoOption';
import type { GitBlob } from '../models/GitBlob';
import type { GitHook } from '../models/GitHook';
import type { GitTreeResponse } from '../models/GitTreeResponse';
import type { Hook } from '../models/Hook';
import type { Issue } from '../models/Issue';
import type { IssueConfig } from '../models/IssueConfig';
import type { IssueConfigValidation } from '../models/IssueConfigValidation';
import type { IssueTemplate } from '../models/IssueTemplate';
import type { ListActionRunResponse } from '../models/ListActionRunResponse';
import type { MergePullRequestOption } from '../models/MergePullRequestOption';
import type { MigrateRepoOptions } from '../models/MigrateRepoOptions';
import type { NewIssuePinsAllowed } from '../models/NewIssuePinsAllowed';
import type { Note } from '../models/Note';
import type { NoteOptions } from '../models/NoteOptions';
import type { PullRequest } from '../models/PullRequest';
import type { PullReview } from '../models/PullReview';
import type { PullReviewComment } from '../models/PullReviewComment';
import type { PullReviewRequestOptions } from '../models/PullReviewRequestOptions';
import type { PushMirror } from '../models/PushMirror';
import type { Reference } from '../models/Reference';
import type { RegistrationToken } from '../models/RegistrationToken';
import type { Release } from '../models/Release';
import type { ReplaceFlagsOption } from '../models/ReplaceFlagsOption';
import type { RepoCollaboratorPermission } from '../models/RepoCollaboratorPermission';
import type { Repository } from '../models/Repository';
import type { RepoTopicOptions } from '../models/RepoTopicOptions';
import type { SearchResults } from '../models/SearchResults';
import type { Secret } from '../models/Secret';
import type { SubmitPullReviewOptions } from '../models/SubmitPullReviewOptions';
import type { SyncForkInfo } from '../models/SyncForkInfo';
import type { Tag } from '../models/Tag';
import type { TagProtection } from '../models/TagProtection';
import type { Team } from '../models/Team';
import type { TopicName } from '../models/TopicName';
import type { TopicResponse } from '../models/TopicResponse';
import type { TrackedTime } from '../models/TrackedTime';
import type { TransferRepoOption } from '../models/TransferRepoOption';
import type { UpdateBranchRepoOption } from '../models/UpdateBranchRepoOption';
import type { UpdateFileOptions } from '../models/UpdateFileOptions';
import type { UpdateRepoAvatarOption } from '../models/UpdateRepoAvatarOption';
import type { UpdateVariableOption } from '../models/UpdateVariableOption';
import type { User } from '../models/User';
import type { WatchInfo } from '../models/WatchInfo';
import type { WikiCommitList } from '../models/WikiCommitList';
import type { WikiPage } from '../models/WikiPage';
import type { WikiPageMetaData } from '../models/WikiPageMetaData';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class RepositoryService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * Migrate a remote git repository
     * @returns Repository Repository
     * @throws ApiError
     */
    repoMigrate({ body, }: {
        body?: MigrateRepoOptions;
    }): CancelablePromise<Repository>;
    /**
     * Search for repositories
     * @returns SearchResults SearchResults
     * @throws ApiError
     */
    repoSearch({ q, topic, includeDesc, uid, priorityOwnerId, teamId, starredBy, _private, isPrivate, template, archived, mode, exclusive, sort, order, page, limit, }: {
        /**
         * keyword
         */
        q?: string;
        /**
         * Limit search to repositories with keyword as topic
         */
        topic?: boolean;
        /**
         * include search of keyword within repository description
         */
        includeDesc?: boolean;
        /**
         * search only for repos that the user with the given id owns or contributes to
         */
        uid?: number;
        /**
         * repo owner to prioritize in the results
         */
        priorityOwnerId?: number;
        /**
         * search only for repos that belong to the given team id
         */
        teamId?: number;
        /**
         * search only for repos that the user with the given id has starred
         */
        starredBy?: number;
        /**
         * include private repositories this user has access to (defaults to true)
         */
        _private?: boolean;
        /**
         * show only public, private or all repositories (defaults to all)
         */
        isPrivate?: boolean;
        /**
         * include template repositories this user has access to (defaults to true)
         */
        template?: boolean;
        /**
         * show only archived, non-archived or all repositories (defaults to all)
         */
        archived?: boolean;
        /**
         * type of repository to search for. Supported values are "fork", "source", "mirror" and "collaborative"
         */
        mode?: string;
        /**
         * if `uid` is given, search only for repos that the user owns
         */
        exclusive?: boolean;
        /**
         * sort repos by attribute. Supported values are "alpha", "created", "updated", "size", "git_size", "lfs_size", "stars", "forks" and "id". Default is "alpha"
         */
        sort?: 'alpha' | 'created' | 'updated' | 'size' | 'git_size' | 'lfs_size' | 'id' | 'stars' | 'forks';
        /**
         * sort order, either "asc" (ascending) or "desc" (descending). Default is "asc", ignored if "sort" is not specified.
         */
        order?: 'asc' | 'desc';
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<SearchResults>;
    /**
     * Get a repository
     * @returns Repository Repository
     * @throws ApiError
     */
    repoGet({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Repository>;
    /**
     * Delete a repository
     * @returns void
     * @throws ApiError
     */
    repoDelete({ owner, repo, }: {
        /**
         * owner of the repo to delete
         */
        owner: string;
        /**
         * name of the repo to delete
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * Edit a repository's properties. Only fields that are set will be changed.
     * @returns Repository Repository
     * @throws ApiError
     */
    repoEdit({ owner, repo, body, }: {
        /**
         * owner of the repo to edit
         */
        owner: string;
        /**
         * name of the repo to edit
         */
        repo: string;
        /**
         * Properties of a repo that you can edit
         */
        body?: EditRepoOption;
    }): CancelablePromise<Repository>;
    /**
     * Search for repository's action jobs according filter conditions
     * @returns ActionRunJob RunJobList is a list of action run jobs
     * @throws ApiError
     */
    repoSearchRunJobs({ owner, repo, labels, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * a comma separated list of run job labels to search for
         */
        labels?: string;
    }): CancelablePromise<Array<ActionRunJob>>;
    /**
     * Get a repository's actions runner registration token
     * @returns RegistrationToken RegistrationToken is a string used to register a runner with a server
     * @throws ApiError
     */
    repoGetRunnerRegistrationToken({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<RegistrationToken>;
    /**
     * List a repository's action runs
     * @returns ListActionRunResponse ActionRunList
     * @throws ApiError
     */
    listActionRuns({ owner, repo, page, limit, event, status, runNumber, headSha, ref, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results, default maximum page size is 50
         */
        limit?: number;
        /**
         * Returns workflow run triggered by the specified events. For example, `push`, `pull_request` or `workflow_dispatch`.
         */
        event?: Array<string>;
        /**
         * Returns workflow runs with the check run status or conclusion that is specified. For example, a conclusion can be success or a status can be in_progress. Only Forgejo Actions can set a status of waiting, pending, or requested.
         *
         */
        status?: Array<string>;
        /**
         * Returns the workflow run associated with the run number.
         *
         */
        runNumber?: number;
        /**
         * Only returns workflow runs that are associated with the specified head_sha.
         */
        headSha?: string;
        /**
         * Only return workflow runs that involve the given Git reference, for example, `refs/heads/main`.
         */
        ref?: string;
    }): CancelablePromise<ListActionRunResponse>;
    /**
     * Get an action run
     * @returns ActionRun ActionRun
     * @throws ApiError
     */
    actionRun({ owner, repo, runId, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the action run
         */
        runId: number;
    }): CancelablePromise<ActionRun>;
    /**
     * List an repo's actions secrets
     * @returns Secret SecretList
     * @throws ApiError
     */
    repoListActionsSecrets({ owner, repo, page, limit, }: {
        /**
         * owner of the repository
         */
        owner: string;
        /**
         * name of the repository
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Secret>>;
    /**
     * Create or Update a secret value in a repository
     * @returns any response when creating a secret
     * @throws ApiError
     */
    updateRepoSecret({ owner, repo, secretname, body, }: {
        /**
         * owner of the repository
         */
        owner: string;
        /**
         * name of the repository
         */
        repo: string;
        /**
         * name of the secret
         */
        secretname: string;
        body?: CreateOrUpdateSecretOption;
    }): CancelablePromise<any>;
    /**
     * Delete a secret in a repository
     * @returns void
     * @throws ApiError
     */
    deleteRepoSecret({ owner, repo, secretname, }: {
        /**
         * owner of the repository
         */
        owner: string;
        /**
         * name of the repository
         */
        repo: string;
        /**
         * name of the secret
         */
        secretname: string;
    }): CancelablePromise<void>;
    /**
     * List a repository's action tasks
     * @returns ActionTaskResponse TasksList
     * @throws ApiError
     */
    listActionTasks({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results, default maximum page size is 50
         */
        limit?: number;
    }): CancelablePromise<ActionTaskResponse>;
    /**
     * Get repo-level variables list
     * @returns ActionVariable VariableList
     * @throws ApiError
     */
    getRepoVariablesList({ owner, repo, page, limit, }: {
        /**
         * name of the owner
         */
        owner: string;
        /**
         * name of the repository
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<ActionVariable>>;
    /**
     * Get a repo-level variable
     * @returns ActionVariable ActionVariable
     * @throws ApiError
     */
    getRepoVariable({ owner, repo, variablename, }: {
        /**
         * name of the owner
         */
        owner: string;
        /**
         * name of the repository
         */
        repo: string;
        /**
         * name of the variable
         */
        variablename: string;
    }): CancelablePromise<ActionVariable>;
    /**
     * Update a repo-level variable
     * @returns any response when updating a repo-level variable
     * @throws ApiError
     */
    updateRepoVariable({ owner, repo, variablename, body, }: {
        /**
         * name of the owner
         */
        owner: string;
        /**
         * name of the repository
         */
        repo: string;
        /**
         * name of the variable
         */
        variablename: string;
        body?: UpdateVariableOption;
    }): CancelablePromise<any>;
    /**
     * Create a repo-level variable
     * @returns any response when creating a repo-level variable
     * @throws ApiError
     */
    createRepoVariable({ owner, repo, variablename, body, }: {
        /**
         * name of the owner
         */
        owner: string;
        /**
         * name of the repository
         */
        repo: string;
        /**
         * name of the variable
         */
        variablename: string;
        body?: CreateVariableOption;
    }): CancelablePromise<any>;
    /**
     * Delete a repo-level variable
     * @returns void
     * @throws ApiError
     */
    deleteRepoVariable({ owner, repo, variablename, }: {
        /**
         * name of the owner
         */
        owner: string;
        /**
         * name of the repository
         */
        repo: string;
        /**
         * name of the variable
         */
        variablename: string;
    }): CancelablePromise<void>;
    /**
     * Dispatches a workflow
     * @returns DispatchWorkflowRun DispatchWorkflowRun is a Workflow Run after dispatching
     * @throws ApiError
     */
    dispatchWorkflow({ owner, repo, workflowfilename, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the workflow
         */
        workflowfilename: string;
        body?: DispatchWorkflowOption;
    }): CancelablePromise<DispatchWorkflowRun>;
    /**
     * List a repository's activity feeds
     * @returns Activity ActivityFeedsList
     * @throws ApiError
     */
    repoListActivityFeeds({ owner, repo, date, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * the date of the activities to be found
         */
        date?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Activity>>;
    /**
     * Get an archive of a repository
     * @returns any success
     * @throws ApiError
     */
    repoGetArchive({ owner, repo, archive, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * the git reference for download with attached archive format (e.g. master.zip)
         */
        archive: string;
    }): CancelablePromise<any>;
    /**
     * Return all users that have write access and can be assigned to issues
     * @returns User UserList
     * @throws ApiError
     */
    repoGetAssignees({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<User>>;
    /**
     * Update a repository's avatar
     * @returns void
     * @throws ApiError
     */
    repoUpdateAvatar({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: UpdateRepoAvatarOption;
    }): CancelablePromise<void>;
    /**
     * Delete a repository's avatar
     * @returns void
     * @throws ApiError
     */
    repoDeleteAvatar({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * List branch protections for a repository
     * @returns BranchProtection BranchProtectionList
     * @throws ApiError
     */
    repoListBranchProtection({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<BranchProtection>>;
    /**
     * Create a branch protections for a repository
     * @returns BranchProtection BranchProtection
     * @throws ApiError
     */
    repoCreateBranchProtection({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateBranchProtectionOption;
    }): CancelablePromise<BranchProtection>;
    /**
     * Get a specific branch protection for the repository
     * @returns BranchProtection BranchProtection
     * @throws ApiError
     */
    repoGetBranchProtection({ owner, repo, name, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of protected branch
         */
        name: string;
    }): CancelablePromise<BranchProtection>;
    /**
     * Delete a specific branch protection for the repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteBranchProtection({ owner, repo, name, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of protected branch
         */
        name: string;
    }): CancelablePromise<void>;
    /**
     * Edit a branch protections for a repository. Only fields that are set will be changed
     * @returns BranchProtection BranchProtection
     * @throws ApiError
     */
    repoEditBranchProtection({ owner, repo, name, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of protected branch
         */
        name: string;
        body?: EditBranchProtectionOption;
    }): CancelablePromise<BranchProtection>;
    /**
     * List a repository's branches
     * @returns Branch BranchList
     * @throws ApiError
     */
    repoListBranches({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Branch>>;
    /**
     * Create a branch
     * @returns Branch Branch
     * @throws ApiError
     */
    repoCreateBranch({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateBranchRepoOption;
    }): CancelablePromise<Branch>;
    /**
     * Retrieve a specific branch from a repository, including its effective branch protection
     * @returns Branch Branch
     * @throws ApiError
     */
    repoGetBranch({ owner, repo, branch, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * branch to get
         */
        branch: string;
    }): CancelablePromise<Branch>;
    /**
     * Delete a specific branch from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteBranch({ owner, repo, branch, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * branch to delete
         */
        branch: string;
    }): CancelablePromise<void>;
    /**
     * Update a branch
     * @returns void
     * @throws ApiError
     */
    repoUpdateBranch({ owner, repo, branch, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the branch
         */
        branch: string;
        body?: UpdateBranchRepoOption;
    }): CancelablePromise<void>;
    /**
     * List a repository's collaborators
     * @returns User UserList
     * @throws ApiError
     */
    repoListCollaborators({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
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
     * Check if a user is a collaborator of a repository
     * If the user is a collaborator, return 204. If the user is not a collaborator, return 404.
     * @returns void
     * @throws ApiError
     */
    repoCheckCollaborator({ owner, repo, collaborator, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * username of the collaborator
         */
        collaborator: string;
    }): CancelablePromise<void>;
    /**
     * Add a collaborator to a repository
     * @returns void
     * @throws ApiError
     */
    repoAddCollaborator({ owner, repo, collaborator, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * username of the collaborator to add
         */
        collaborator: string;
        body?: AddCollaboratorOption;
    }): CancelablePromise<void>;
    /**
     * Delete a collaborator from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteCollaborator({ owner, repo, collaborator, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * username of the collaborator to delete
         */
        collaborator: string;
    }): CancelablePromise<void>;
    /**
     * Get repository permissions for a user
     * @returns RepoCollaboratorPermission RepoCollaboratorPermission
     * @throws ApiError
     */
    repoGetRepoPermissions({ owner, repo, collaborator, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * username of the collaborator
         */
        collaborator: string;
    }): CancelablePromise<RepoCollaboratorPermission>;
    /**
     * Get a list of all commits from a repository
     * @returns Commit CommitList
     * @throws ApiError
     */
    repoGetAllCommits({ owner, repo, sha, path, stat, verification, files, page, limit, not, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * SHA or branch to start listing commits from (usually 'master')
         */
        sha?: string;
        /**
         * filepath of a file/dir
         */
        path?: string;
        /**
         * include diff stats for every commit (disable for speedup, default 'true')
         */
        stat?: boolean;
        /**
         * include verification for every commit (disable for speedup, default 'true')
         */
        verification?: boolean;
        /**
         * include a list of affected files for every commit (disable for speedup, default 'true')
         */
        files?: boolean;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results (ignored if used with 'path')
         */
        limit?: number;
        /**
         * commits that match the given specifier will not be listed.
         */
        not?: string;
    }): CancelablePromise<Array<Commit>>;
    /**
     * Get a commit's combined status, by branch/tag/commit reference
     * @returns CombinedStatus CombinedStatus
     * @throws ApiError
     */
    repoGetCombinedStatusByRef({ owner, repo, ref, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of branch/tag/commit
         */
        ref: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<CombinedStatus>;
    /**
     * Get a commit's statuses, by branch/tag/commit reference
     * @returns CommitStatus CommitStatusList
     * @throws ApiError
     */
    repoListStatusesByRef({ owner, repo, ref, sort, state, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of branch/tag/commit
         */
        ref: string;
        /**
         * type of sort
         */
        sort?: 'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex';
        /**
         * type of state
         */
        state?: 'pending' | 'success' | 'error' | 'failure' | 'warning';
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<CommitStatus>>;
    /**
     * Get the pull request of the commit
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoGetCommitPullRequest({ owner, repo, sha, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * SHA of the commit to get
         */
        sha: string;
    }): CancelablePromise<PullRequest>;
    /**
     * Get commit comparison information
     * @returns Compare
     * @throws ApiError
     */
    repoCompareDiff({ owner, repo, basehead, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * compare two branches or commits
         */
        basehead: string;
    }): CancelablePromise<Compare>;
    /**
     * Gets the metadata of all the entries of the root dir
     * @returns ContentsResponse ContentsListResponse
     * @throws ApiError
     */
    repoGetContentsList({ owner, repo, ref, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * The name of the commit/branch/tag. Default the repository’s default branch (usually master)
         */
        ref?: string;
    }): CancelablePromise<Array<ContentsResponse>>;
    /**
     * Modify multiple files in a repository
     * @returns FilesResponse FilesResponse
     * @throws ApiError
     */
    repoChangeFiles({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body: ChangeFilesOptions;
    }): CancelablePromise<FilesResponse>;
    /**
     * Gets the metadata and contents (if a file) of an entry in a repository, or a list of entries if a dir
     * @returns ContentsResponse ContentsResponse
     * @throws ApiError
     */
    repoGetContents({ owner, repo, filepath, ref, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * path of the dir, file, symlink or submodule in the repo
         */
        filepath: string;
        /**
         * The name of the commit/branch/tag. Default the repository’s default branch (usually master)
         */
        ref?: string;
    }): CancelablePromise<ContentsResponse>;
    /**
     * Update a file in a repository
     * @returns FileResponse FileResponse
     * @throws ApiError
     */
    repoUpdateFile({ owner, repo, filepath, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * path of the file to update
         */
        filepath: string;
        body: UpdateFileOptions;
    }): CancelablePromise<FileResponse>;
    /**
     * Create a file in a repository
     * @returns FileResponse FileResponse
     * @throws ApiError
     */
    repoCreateFile({ owner, repo, filepath, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * path of the file to create
         */
        filepath: string;
        body: CreateFileOptions;
    }): CancelablePromise<FileResponse>;
    /**
     * Delete a file in a repository
     * @returns FileDeleteResponse FileDeleteResponse
     * @throws ApiError
     */
    repoDeleteFile({ owner, repo, filepath, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * path of the file to delete
         */
        filepath: string;
        body: DeleteFileOptions;
    }): CancelablePromise<FileDeleteResponse>;
    /**
     * Convert a mirror repo to a normal repo.
     * @returns Repository Repository
     * @throws ApiError
     */
    repoConvert({ owner, repo, }: {
        /**
         * owner of the repo to convert
         */
        owner: string;
        /**
         * name of the repo to convert
         */
        repo: string;
    }): CancelablePromise<Repository>;
    /**
     * Apply diff patch to repository
     * @returns FileResponse FileResponse
     * @throws ApiError
     */
    repoApplyDiffPatch({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body: UpdateFileOptions;
    }): CancelablePromise<FileResponse>;
    /**
     * Get the EditorConfig definitions of a file in a repository
     * @returns string definitions
     * @throws ApiError
     */
    repoGetEditorConfig({ owner, repo, filepath, ref, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * filepath of file to get
         */
        filepath: string;
        /**
         * The name of the commit/branch/tag. Default the repository’s default branch (usually master)
         */
        ref?: string;
    }): CancelablePromise<Record<string, string>>;
    /**
     * List a repository's flags
     * @returns string StringSlice
     * @throws ApiError
     */
    repoListFlags({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<string>>;
    /**
     * Replace all flags of a repository
     * @returns void
     * @throws ApiError
     */
    repoReplaceAllFlags({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: ReplaceFlagsOption;
    }): CancelablePromise<void>;
    /**
     * Remove all flags from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteAllFlags({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * Check if a repository has a given flag
     * @returns void
     * @throws ApiError
     */
    repoCheckFlag({ owner, repo, flag, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the flag
         */
        flag: string;
    }): CancelablePromise<void>;
    /**
     * Add a flag to a repository
     * @returns void
     * @throws ApiError
     */
    repoAddFlag({ owner, repo, flag, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the flag
         */
        flag: string;
    }): CancelablePromise<void>;
    /**
     * Remove a flag from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteFlag({ owner, repo, flag, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the flag
         */
        flag: string;
    }): CancelablePromise<void>;
    /**
     * List a repository's forks
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    listForks({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Repository>>;
    /**
     * Fork a repository
     * @returns Repository Repository
     * @throws ApiError
     */
    createFork({ owner, repo, body, }: {
        /**
         * owner of the repo to fork
         */
        owner: string;
        /**
         * name of the repo to fork
         */
        repo: string;
        body?: CreateForkOption;
    }): CancelablePromise<Repository>;
    /**
     * Gets multiple blobs of a repository.
     * @returns GitBlob GitBlobList
     * @throws ApiError
     */
    getBlobs({ owner, repo, shas, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * a comma separated list of blob-sha (mind the overall URL-length limit of ~2,083 chars)
         */
        shas: string;
    }): CancelablePromise<Array<GitBlob>>;
    /**
     * Gets the blob of a repository.
     * @returns GitBlob GitBlob
     * @throws ApiError
     */
    getBlob({ owner, repo, sha, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * sha of the blob to retrieve
         */
        sha: string;
    }): CancelablePromise<GitBlob>;
    /**
     * Get a single commit from a repository
     * @returns Commit Commit
     * @throws ApiError
     */
    repoGetSingleCommit({ owner, repo, sha, stat, verification, files, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * a git ref or commit sha
         */
        sha: string;
        /**
         * include diff stats for every commit (disable for speedup, default 'true')
         */
        stat?: boolean;
        /**
         * include verification for every commit (disable for speedup, default 'true')
         */
        verification?: boolean;
        /**
         * include a list of affected files for every commit (disable for speedup, default 'true')
         */
        files?: boolean;
    }): CancelablePromise<Commit>;
    /**
     * Get a commit's diff or patch
     * @returns string APIString is a string response
     * @throws ApiError
     */
    repoDownloadCommitDiffOrPatch({ owner, repo, sha, diffType, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * SHA of the commit to get
         */
        sha: string;
        /**
         * whether the output is diff or patch
         */
        diffType: 'diff' | 'patch';
    }): CancelablePromise<string>;
    /**
     * Get a note corresponding to a single commit from a repository
     * @returns Note Note
     * @throws ApiError
     */
    repoGetNote({ owner, repo, sha, verification, files, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * a git ref or commit sha
         */
        sha: string;
        /**
         * include verification for every commit (disable for speedup, default 'true')
         */
        verification?: boolean;
        /**
         * include a list of affected files for every commit (disable for speedup, default 'true')
         */
        files?: boolean;
    }): CancelablePromise<Note>;
    /**
     * Set a note corresponding to a single commit from a repository
     * @returns Note Note
     * @throws ApiError
     */
    repoSetNote({ owner, repo, sha, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * a git ref or commit sha
         */
        sha: string;
        body?: NoteOptions;
    }): CancelablePromise<Note>;
    /**
     * Removes a note corresponding to a single commit from a repository
     * @returns void
     * @throws ApiError
     */
    repoRemoveNote({ owner, repo, sha, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * a git ref or commit sha
         */
        sha: string;
    }): CancelablePromise<void>;
    /**
     * Get specified ref or filtered repository's refs
     * @returns Reference ReferenceList
     * @throws ApiError
     */
    repoListAllGitRefs({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<Reference>>;
    /**
     * Get specified ref or filtered repository's refs
     * @returns Reference ReferenceList
     * @throws ApiError
     */
    repoListGitRefs({ owner, repo, ref, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * part or full name of the ref
         */
        ref: string;
    }): CancelablePromise<Array<Reference>>;
    /**
     * Gets the tag object of an annotated tag (not lightweight tags)
     * @returns AnnotatedTag AnnotatedTag
     * @throws ApiError
     */
    getAnnotatedTag({ owner, repo, sha, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * sha of the tag. The Git tags API only supports annotated tag objects, not lightweight tags.
         */
        sha: string;
    }): CancelablePromise<AnnotatedTag>;
    /**
     * Gets the tree of a repository.
     * @returns GitTreeResponse GitTreeResponse
     * @throws ApiError
     */
    getTree({ owner, repo, sha, recursive, page, perPage, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * sha of the commit
         */
        sha: string;
        /**
         * show all directories and files
         */
        recursive?: boolean;
        /**
         * page number; the 'truncated' field in the response will be true if there are still more items after this page, false if the last page
         */
        page?: number;
        /**
         * number of items per page
         */
        perPage?: number;
    }): CancelablePromise<GitTreeResponse>;
    /**
     * List the hooks in a repository
     * @returns Hook HookList
     * @throws ApiError
     */
    repoListHooks({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Hook>>;
    /**
     * Create a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    repoCreateHook({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateHookOption;
    }): CancelablePromise<Hook>;
    /**
     * List the Git hooks in a repository
     * @returns GitHook GitHookList
     * @throws ApiError
     */
    repoListGitHooks({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<GitHook>>;
    /**
     * Get a Git hook
     * @returns GitHook GitHook
     * @throws ApiError
     */
    repoGetGitHook({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the hook to get
         */
        id: string;
    }): CancelablePromise<GitHook>;
    /**
     * Delete a Git hook in a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteGitHook({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the hook to get
         */
        id: string;
    }): CancelablePromise<void>;
    /**
     * Edit a Git hook in a repository
     * @returns GitHook GitHook
     * @throws ApiError
     */
    repoEditGitHook({ owner, repo, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the hook to get
         */
        id: string;
        body?: EditGitHookOption;
    }): CancelablePromise<GitHook>;
    /**
     * Get a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    repoGetHook({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the hook to get
         */
        id: number;
    }): CancelablePromise<Hook>;
    /**
     * Delete a hook in a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteHook({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the hook to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Edit a hook in a repository
     * @returns Hook Hook
     * @throws ApiError
     */
    repoEditHook({ owner, repo, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the hook
         */
        id: number;
        body?: EditHookOption;
    }): CancelablePromise<Hook>;
    /**
     * Test a push webhook
     * @returns void
     * @throws ApiError
     */
    repoTestHook({ owner, repo, id, ref, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the hook to test
         */
        id: number;
        /**
         * The name of the commit/branch/tag, indicates which commit will be loaded to the webhook payload.
         */
        ref?: string;
    }): CancelablePromise<void>;
    /**
     * Returns the issue config for a repo
     * @returns IssueConfig RepoIssueConfig
     * @throws ApiError
     */
    repoGetIssueConfig({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<IssueConfig>;
    /**
     * Returns the validation information for a issue config
     * @returns IssueConfigValidation RepoIssueConfigValidation
     * @throws ApiError
     */
    repoValidateIssueConfig({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<IssueConfigValidation>;
    /**
     * Get available issue templates for a repository
     * @returns IssueTemplate IssueTemplates
     * @throws ApiError
     */
    repoGetIssueTemplates({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<IssueTemplate>>;
    /**
     * List a repo's pinned issues
     * @returns Issue IssueList
     * @throws ApiError
     */
    repoListPinnedIssues({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<Issue>>;
    /**
     * List a repository's keys
     * @returns DeployKey DeployKeyList
     * @throws ApiError
     */
    repoListKeys({ owner, repo, keyId, fingerprint, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * the key_id to search for
         */
        keyId?: number;
        /**
         * fingerprint of the key
         */
        fingerprint?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<DeployKey>>;
    /**
     * Add a key to a repository
     * @returns DeployKey DeployKey
     * @throws ApiError
     */
    repoCreateKey({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateKeyOption;
    }): CancelablePromise<DeployKey>;
    /**
     * Get a repository's key by id
     * @returns DeployKey DeployKey
     * @throws ApiError
     */
    repoGetKey({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the key to get
         */
        id: number;
    }): CancelablePromise<DeployKey>;
    /**
     * Delete a key from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteKey({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the key to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Get languages and number of bytes of code written
     * @returns number LanguageStatistics
     * @throws ApiError
     */
    repoGetLanguages({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Record<string, number>>;
    /**
     * Get a file or it's LFS object from a repository
     * @returns binary Returns raw file content.
     * @throws ApiError
     */
    repoGetRawFileOrLfs({ owner, repo, filepath, ref, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * filepath of the file to get
         */
        filepath: string;
        /**
         * The name of the commit/branch/tag. Default the repository’s default branch (usually master)
         */
        ref?: string;
    }): CancelablePromise<Blob>;
    /**
     * Sync a mirrored repository
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    repoMirrorSync({ owner, repo, }: {
        /**
         * owner of the repo to sync
         */
        owner: string;
        /**
         * name of the repo to sync
         */
        repo: string;
    }): CancelablePromise<any>;
    /**
     * Returns if new Issue Pins are allowed
     * @returns NewIssuePinsAllowed RepoNewIssuePinsAllowed
     * @throws ApiError
     */
    repoNewPinAllowed({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<NewIssuePinsAllowed>;
    /**
     * List a repo's pull requests. If a pull request is selected but fails to be retrieved for any reason, it will be a null value in the list of results.
     * @returns PullRequest PullRequestList
     * @throws ApiError
     */
    repoListPullRequests({ owner, repo, state, sort, milestone, labels, poster, page, limit, }: {
        /**
         * Owner of the repo
         */
        owner: string;
        /**
         * Name of the repo
         */
        repo: string;
        /**
         * State of pull request
         */
        state?: 'open' | 'closed' | 'all';
        /**
         * Type of sort
         */
        sort?: 'oldest' | 'recentupdate' | 'recentclose' | 'leastupdate' | 'mostcomment' | 'leastcomment' | 'priority';
        /**
         * ID of the milestone
         */
        milestone?: number;
        /**
         * Label IDs
         */
        labels?: Array<number>;
        /**
         * Filter by pull request author
         */
        poster?: string;
        /**
         * Page number of results to return (1-based)
         */
        page?: number;
        /**
         * Page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<PullRequest>>;
    /**
     * Create a pull request
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoCreatePullRequest({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreatePullRequestOption;
    }): CancelablePromise<PullRequest>;
    /**
     * List a repo's pinned pull requests
     * @returns PullRequest PullRequestList
     * @throws ApiError
     */
    repoListPinnedPullRequests({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<PullRequest>>;
    /**
     * Get a pull request by base and head
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoGetPullRequestByBaseHead({ owner, repo, base, head, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * base of the pull request to get
         */
        base: string;
        /**
         * head of the pull request to get
         */
        head: string;
    }): CancelablePromise<PullRequest>;
    /**
     * Get a pull request
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoGetPullRequest({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request to get
         */
        index: number;
    }): CancelablePromise<PullRequest>;
    /**
     * Update a pull request. If using deadline only the date will be taken into account, and time of day ignored.
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoEditPullRequest({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request to edit
         */
        index: number;
        body?: EditPullRequestOption;
    }): CancelablePromise<PullRequest>;
    /**
     * Get a pull request diff or patch
     * @returns string APIString is a string response
     * @throws ApiError
     */
    repoDownloadPullDiffOrPatch({ owner, repo, index, diffType, binary, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request to get
         */
        index: number;
        /**
         * whether the output is diff or patch
         */
        diffType: 'diff' | 'patch';
        /**
         * whether to include binary file changes. if true, the diff is applicable with `git apply`
         */
        binary?: boolean;
    }): CancelablePromise<string>;
    /**
     * Get commits for a pull request
     * @returns Commit CommitList
     * @throws ApiError
     */
    repoGetPullRequestCommits({ owner, repo, index, page, limit, verification, files, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request to get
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
        /**
         * include verification for every commit (disable for speedup, default 'true')
         */
        verification?: boolean;
        /**
         * include a list of affected files for every commit (disable for speedup, default 'true')
         */
        files?: boolean;
    }): CancelablePromise<Array<Commit>>;
    /**
     * Get changed files for a pull request
     * @returns ChangedFile ChangedFileList
     * @throws ApiError
     */
    repoGetPullRequestFiles({ owner, repo, index, skipTo, whitespace, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request to get
         */
        index: number;
        /**
         * skip to given file
         */
        skipTo?: string;
        /**
         * whitespace behavior
         */
        whitespace?: 'ignore-all' | 'ignore-change' | 'ignore-eol' | 'show-all';
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<ChangedFile>>;
    /**
     * Check if a pull request has been merged
     * @returns void
     * @throws ApiError
     */
    repoPullRequestIsMerged({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
    }): CancelablePromise<void>;
    /**
     * Merge a pull request
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    repoMergePullRequest({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request to merge
         */
        index: number;
        body?: MergePullRequestOption;
    }): CancelablePromise<any>;
    /**
     * Cancel the scheduled auto merge for the given pull request
     * @returns void
     * @throws ApiError
     */
    repoCancelScheduledAutoMerge({ owner, repo, index, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request to merge
         */
        index: number;
    }): CancelablePromise<void>;
    /**
     * Create review requests for a pull request
     * @returns PullReview PullReviewList
     * @throws ApiError
     */
    repoCreatePullReviewRequests({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        body: PullReviewRequestOptions;
    }): CancelablePromise<Array<PullReview>>;
    /**
     * Cancel review requests for a pull request
     * @returns void
     * @throws ApiError
     */
    repoDeletePullReviewRequests({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        body: PullReviewRequestOptions;
    }): CancelablePromise<void>;
    /**
     * List all reviews for a pull request
     * @returns PullReview PullReviewList
     * @throws ApiError
     */
    repoListPullReviews({ owner, repo, index, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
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
    }): CancelablePromise<Array<PullReview>>;
    /**
     * Create a review to an pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoCreatePullReview({ owner, repo, index, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        body: CreatePullReviewOptions;
    }): CancelablePromise<PullReview>;
    /**
     * Get a specific review for a pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoGetPullReview({ owner, repo, index, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
    }): CancelablePromise<PullReview>;
    /**
     * Submit a pending review to an pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoSubmitPullReview({ owner, repo, index, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
        body: SubmitPullReviewOptions;
    }): CancelablePromise<PullReview>;
    /**
     * Delete a specific review from a pull request
     * @returns void
     * @throws ApiError
     */
    repoDeletePullReview({ owner, repo, index, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Get a specific review for a pull request
     * @returns PullReviewComment PullCommentList
     * @throws ApiError
     */
    repoGetPullReviewComments({ owner, repo, index, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
    }): CancelablePromise<Array<PullReviewComment>>;
    /**
     * Add a new comment to a pull request review
     * @returns PullReviewComment PullComment
     * @throws ApiError
     */
    repoCreatePullReviewComment({ owner, repo, index, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
        body: CreatePullReviewComment;
    }): CancelablePromise<PullReviewComment>;
    /**
     * Get a pull review comment
     * @returns PullReviewComment PullComment
     * @throws ApiError
     */
    repoGetPullReviewComment({ owner, repo, index, id, comment, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
        /**
         * id of the comment
         */
        comment: number;
    }): CancelablePromise<PullReviewComment>;
    /**
     * Delete a pull review comment
     * @returns void
     * @throws ApiError
     */
    repoDeletePullReviewComment({ owner, repo, index, id, comment, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
        /**
         * id of the comment
         */
        comment: number;
    }): CancelablePromise<void>;
    /**
     * Dismiss a review for a pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoDismissPullReview({ owner, repo, index, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
        body: DismissPullReviewOptions;
    }): CancelablePromise<PullReview>;
    /**
     * Cancel to dismiss a review for a pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoUnDismissPullReview({ owner, repo, index, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request
         */
        index: number;
        /**
         * id of the review
         */
        id: number;
    }): CancelablePromise<PullReview>;
    /**
     * Merge PR's baseBranch into headBranch
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    repoUpdatePullRequest({ owner, repo, index, style, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * index of the pull request to get
         */
        index: number;
        /**
         * how to update pull request
         */
        style?: 'merge' | 'rebase';
    }): CancelablePromise<any>;
    /**
     * Get all push mirrors of the repository
     * @returns PushMirror PushMirrorList
     * @throws ApiError
     */
    repoListPushMirrors({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<PushMirror>>;
    /**
     * Set up a new push mirror in a repository
     * @returns PushMirror PushMirror
     * @throws ApiError
     */
    repoAddPushMirror({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreatePushMirrorOption;
    }): CancelablePromise<PushMirror>;
    /**
     * Sync all push mirrored repository
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    repoPushMirrorSync({ owner, repo, }: {
        /**
         * owner of the repo to sync
         */
        owner: string;
        /**
         * name of the repo to sync
         */
        repo: string;
    }): CancelablePromise<any>;
    /**
     * Get push mirror of the repository by remoteName
     * @returns PushMirror PushMirror
     * @throws ApiError
     */
    repoGetPushMirrorByRemoteName({ owner, repo, name, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * remote name of push mirror
         */
        name: string;
    }): CancelablePromise<PushMirror>;
    /**
     * Remove a push mirror from a repository by remoteName
     * @returns void
     * @throws ApiError
     */
    repoDeletePushMirror({ owner, repo, name, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * remote name of the pushMirror
         */
        name: string;
    }): CancelablePromise<void>;
    /**
     * Get a file from a repository
     * @returns binary Returns raw file content.
     * @throws ApiError
     */
    repoGetRawFile({ owner, repo, filepath, ref, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * filepath of the file to get
         */
        filepath: string;
        /**
         * The name of the commit/branch/tag. Default the repository’s default branch (usually master)
         */
        ref?: string;
    }): CancelablePromise<Blob>;
    /**
     * List a repo's releases
     * @returns Release ReleaseList
     * @throws ApiError
     */
    repoListReleases({ owner, repo, draft, preRelease, q, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * filter (exclude / include) drafts, if you dont have repo write access none will show
         */
        draft?: boolean;
        /**
         * filter (exclude / include) pre-releases
         */
        preRelease?: boolean;
        /**
         * Search string
         */
        q?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Release>>;
    /**
     * Create a release
     * @returns Release Release
     * @throws ApiError
     */
    repoCreateRelease({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateReleaseOption;
    }): CancelablePromise<Release>;
    /**
     * Gets the most recent non-prerelease, non-draft release of a repository, sorted by created_at
     * @returns Release Release
     * @throws ApiError
     */
    repoGetLatestRelease({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Release>;
    /**
     * Get a release by tag name
     * @returns Release Release
     * @throws ApiError
     */
    repoGetReleaseByTag({ owner, repo, tag, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * tag name of the release to get
         */
        tag: string;
    }): CancelablePromise<Release>;
    /**
     * Delete a release by tag name
     * @returns void
     * @throws ApiError
     */
    repoDeleteReleaseByTag({ owner, repo, tag, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * tag name of the release to delete
         */
        tag: string;
    }): CancelablePromise<void>;
    /**
     * Get a release
     * @returns Release Release
     * @throws ApiError
     */
    repoGetRelease({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the release to get
         */
        id: number;
    }): CancelablePromise<Release>;
    /**
     * Delete a release
     * @returns void
     * @throws ApiError
     */
    repoDeleteRelease({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the release to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Update a release
     * @returns Release Release
     * @throws ApiError
     */
    repoEditRelease({ owner, repo, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the release to edit
         */
        id: number;
        body?: EditReleaseOption;
    }): CancelablePromise<Release>;
    /**
     * List release's attachments
     * @returns Attachment AttachmentList
     * @throws ApiError
     */
    repoListReleaseAttachments({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the release
         */
        id: number;
    }): CancelablePromise<Array<Attachment>>;
    /**
     * Create a release attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    repoCreateReleaseAttachment({ owner, repo, id, name, attachment, externalUrl, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the release
         */
        id: number;
        /**
         * name of the attachment
         */
        name?: string;
        /**
         * attachment to upload (this parameter is incompatible with `external_url`)
         */
        attachment?: Blob;
        /**
         * url to external asset (this parameter is incompatible with `attachment`)
         */
        externalUrl?: string;
    }): CancelablePromise<Attachment>;
    /**
     * Get a release attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    repoGetReleaseAttachment({ owner, repo, id, attachmentId, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the release
         */
        id: number;
        /**
         * id of the attachment to get
         */
        attachmentId: number;
    }): CancelablePromise<Attachment>;
    /**
     * Delete a release attachment
     * @returns void
     * @throws ApiError
     */
    repoDeleteReleaseAttachment({ owner, repo, id, attachmentId, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the release
         */
        id: number;
        /**
         * id of the attachment to delete
         */
        attachmentId: number;
    }): CancelablePromise<void>;
    /**
     * Edit a release attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    repoEditReleaseAttachment({ owner, repo, id, attachmentId, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the release
         */
        id: number;
        /**
         * id of the attachment to edit
         */
        attachmentId: number;
        body?: EditAttachmentOptions;
    }): CancelablePromise<Attachment>;
    /**
     * Return all users that can be requested to review in this repo
     * @returns User UserList
     * @throws ApiError
     */
    repoGetReviewers({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<User>>;
    /**
     * Get signing-key.gpg for given repository
     * @returns string GPG armored public key
     * @throws ApiError
     */
    repoSigningKey({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<string>;
    /**
     * List a repo's stargazers
     * @returns User UserList
     * @throws ApiError
     */
    repoListStargazers({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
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
     * Get a commit's statuses
     * @returns CommitStatus CommitStatusList
     * @throws ApiError
     */
    repoListStatuses({ owner, repo, sha, sort, state, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * sha of the commit
         */
        sha: string;
        /**
         * type of sort
         */
        sort?: 'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex';
        /**
         * type of state
         */
        state?: 'pending' | 'success' | 'error' | 'failure' | 'warning';
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<CommitStatus>>;
    /**
     * Create a commit status
     * @returns CommitStatus CommitStatus
     * @throws ApiError
     */
    repoCreateStatus({ owner, repo, sha, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * sha of the commit
         */
        sha: string;
        body?: CreateStatusOption;
    }): CancelablePromise<CommitStatus>;
    /**
     * List a repo's watchers
     * @returns User UserList
     * @throws ApiError
     */
    repoListSubscribers({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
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
     * Check if the current user is watching a repo
     * @returns WatchInfo WatchInfo
     * @throws ApiError
     */
    userCurrentCheckSubscription({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<WatchInfo>;
    /**
     * Watch a repo
     * @returns WatchInfo WatchInfo
     * @throws ApiError
     */
    userCurrentPutSubscription({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<WatchInfo>;
    /**
     * Unwatch a repo
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteSubscription({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * Gets information about syncing the fork default branch with the base branch
     * @returns SyncForkInfo SyncForkInfo
     * @throws ApiError
     */
    repoSyncForkDefaultInfo({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<SyncForkInfo>;
    /**
     * Syncs the default branch of a fork with the base branch
     * @returns void
     * @throws ApiError
     */
    repoSyncForkDefault({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * Gets information about syncing a fork branch with the base branch
     * @returns SyncForkInfo SyncForkInfo
     * @throws ApiError
     */
    repoSyncForkBranchInfo({ owner, repo, branch, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * The branch
         */
        branch: string;
    }): CancelablePromise<SyncForkInfo>;
    /**
     * Syncs a fork branch with the base branch
     * @returns void
     * @throws ApiError
     */
    repoSyncForkBranch({ owner, repo, branch, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * The branch
         */
        branch: string;
    }): CancelablePromise<void>;
    /**
     * List tag protections for a repository
     * @returns TagProtection TagProtectionList
     * @throws ApiError
     */
    repoListTagProtection({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<TagProtection>>;
    /**
     * Create a tag protections for a repository
     * @returns TagProtection TagProtection
     * @throws ApiError
     */
    repoCreateTagProtection({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateTagProtectionOption;
    }): CancelablePromise<TagProtection>;
    /**
     * Get a specific tag protection for the repository
     * @returns TagProtection TagProtection
     * @throws ApiError
     */
    repoGetTagProtection({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of the tag protect to get
         */
        id: number;
    }): CancelablePromise<TagProtection>;
    /**
     * Delete a specific tag protection for the repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteTagProtection({ owner, repo, id, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of protected tag
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Edit a tag protections for a repository. Only fields that are set will be changed
     * @returns TagProtection TagProtection
     * @throws ApiError
     */
    repoEditTagProtection({ owner, repo, id, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * id of protected tag
         */
        id: number;
        body?: EditTagProtectionOption;
    }): CancelablePromise<TagProtection>;
    /**
     * List a repository's tags
     * @returns Tag TagList
     * @throws ApiError
     */
    repoListTags({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results, default maximum page size is 50
         */
        limit?: number;
    }): CancelablePromise<Array<Tag>>;
    /**
     * Create a new git tag in a repository
     * @returns Tag Tag
     * @throws ApiError
     */
    repoCreateTag({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateTagOption;
    }): CancelablePromise<Tag>;
    /**
     * Get the tag of a repository by tag name
     * @returns Tag Tag
     * @throws ApiError
     */
    repoGetTag({ owner, repo, tag, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of tag
         */
        tag: string;
    }): CancelablePromise<Tag>;
    /**
     * Delete a repository's tag by name
     * @returns void
     * @throws ApiError
     */
    repoDeleteTag({ owner, repo, tag, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of tag to delete
         */
        tag: string;
    }): CancelablePromise<void>;
    /**
     * List a repository's teams
     * @returns Team TeamList
     * @throws ApiError
     */
    repoListTeams({ owner, repo, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
    }): CancelablePromise<Array<Team>>;
    /**
     * Check if a team is assigned to a repository
     * @returns Team Team
     * @throws ApiError
     */
    repoCheckTeam({ owner, repo, team, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * team name
         */
        team: string;
    }): CancelablePromise<Team>;
    /**
     * Add a team to a repository
     * @returns void
     * @throws ApiError
     */
    repoAddTeam({ owner, repo, team, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * team name
         */
        team: string;
    }): CancelablePromise<void>;
    /**
     * Delete a team from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteTeam({ owner, repo, team, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * team name
         */
        team: string;
    }): CancelablePromise<void>;
    /**
     * List a repo's tracked times
     * @returns TrackedTime TrackedTimeList
     * @throws ApiError
     */
    repoTrackedTimes({ owner, repo, user, since, before, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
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
     * @deprecated
     * List a user's tracked times in a repo
     * @returns TrackedTime TrackedTimeList
     * @throws ApiError
     */
    userTrackedTimes({ owner, repo, user, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * username of user
         */
        user: string;
    }): CancelablePromise<Array<TrackedTime>>;
    /**
     * Get list of topics that a repository has
     * @returns TopicName TopicNames
     * @throws ApiError
     */
    repoListTopics({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<TopicName>;
    /**
     * Replace list of topics for a repository
     * @returns void
     * @throws ApiError
     */
    repoUpdateTopics({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: RepoTopicOptions;
    }): CancelablePromise<void>;
    /**
     * Add a topic to a repository
     * @returns void
     * @throws ApiError
     */
    repoAddTopic({ owner, repo, topic, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the topic to add
         */
        topic: string;
    }): CancelablePromise<void>;
    /**
     * Delete a topic from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteTopic({ owner, repo, topic, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the topic to delete
         */
        topic: string;
    }): CancelablePromise<void>;
    /**
     * Transfer a repo ownership
     * @returns Repository Repository
     * @throws ApiError
     */
    repoTransfer({ owner, repo, body, }: {
        /**
         * owner of the repo to transfer
         */
        owner: string;
        /**
         * name of the repo to transfer
         */
        repo: string;
        /**
         * Transfer Options
         */
        body: TransferRepoOption;
    }): CancelablePromise<Repository>;
    /**
     * Accept a repo transfer
     * @returns Repository Repository
     * @throws ApiError
     */
    acceptRepoTransfer({ owner, repo, }: {
        /**
         * owner of the repo to transfer
         */
        owner: string;
        /**
         * name of the repo to transfer
         */
        repo: string;
    }): CancelablePromise<Repository>;
    /**
     * Reject a repo transfer
     * @returns Repository Repository
     * @throws ApiError
     */
    rejectRepoTransfer({ owner, repo, }: {
        /**
         * owner of the repo to transfer
         */
        owner: string;
        /**
         * name of the repo to transfer
         */
        repo: string;
    }): CancelablePromise<Repository>;
    /**
     * Create a wiki page
     * @returns WikiPage WikiPage
     * @throws ApiError
     */
    repoCreateWikiPage({ owner, repo, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        body?: CreateWikiPageOptions;
    }): CancelablePromise<WikiPage>;
    /**
     * Get a wiki page
     * @returns WikiPage WikiPage
     * @throws ApiError
     */
    repoGetWikiPage({ owner, repo, pageName, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the page
         */
        pageName: string;
    }): CancelablePromise<WikiPage>;
    /**
     * Delete a wiki page
     * @returns void
     * @throws ApiError
     */
    repoDeleteWikiPage({ owner, repo, pageName, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the page
         */
        pageName: string;
    }): CancelablePromise<void>;
    /**
     * Edit a wiki page
     * @returns WikiPage WikiPage
     * @throws ApiError
     */
    repoEditWikiPage({ owner, repo, pageName, body, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the page
         */
        pageName: string;
        body?: CreateWikiPageOptions;
    }): CancelablePromise<WikiPage>;
    /**
     * Get all wiki pages
     * @returns WikiPageMetaData WikiPageList
     * @throws ApiError
     */
    repoGetWikiPages({ owner, repo, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<WikiPageMetaData>>;
    /**
     * Get revisions of a wiki page
     * @returns WikiCommitList WikiCommitList
     * @throws ApiError
     */
    repoGetWikiPageRevisions({ owner, repo, pageName, page, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * name of the page
         */
        pageName: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
    }): CancelablePromise<WikiCommitList>;
    /**
     * Create a repository using a template
     * @returns Repository Repository
     * @throws ApiError
     */
    generateRepo({ templateOwner, templateRepo, body, }: {
        /**
         * name of the template repository owner
         */
        templateOwner: string;
        /**
         * name of the template repository
         */
        templateRepo: string;
        body?: GenerateRepoOption;
    }): CancelablePromise<Repository>;
    /**
     * Get a repository by id
     * @returns Repository Repository
     * @throws ApiError
     */
    repoGetById({ id, }: {
        /**
         * id of the repo to get
         */
        id: number;
    }): CancelablePromise<Repository>;
    /**
     * Search for topics by keyword
     * @returns any SearchResults of a successful search
     * @throws ApiError
     */
    topicSearch({ q, page, limit, }: {
        /**
         * keyword to search for
         */
        q: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<{
        topics?: Array<TopicResponse>;
    }>;
    /**
     * Create a repository
     * @returns Repository Repository
     * @throws ApiError
     */
    createCurrentUserRepo({ body, }: {
        body?: CreateRepoOption;
    }): CancelablePromise<Repository>;
}
