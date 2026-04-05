"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RepositoryService = void 0;
class RepositoryService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * Migrate a remote git repository
     * @returns Repository Repository
     * @throws ApiError
     */
    repoMigrate({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/migrate',
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                409: `The repository with the same name already exists.`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Search for repositories
     * @returns SearchResults SearchResults
     * @throws ApiError
     */
    repoSearch({ q, topic, includeDesc, uid, priorityOwnerId, teamId, starredBy, _private, isPrivate, template, archived, mode, exclusive, sort, order, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/search',
            query: {
                'q': q,
                'topic': topic,
                'includeDesc': includeDesc,
                'uid': uid,
                'priority_owner_id': priorityOwnerId,
                'team_id': teamId,
                'starredBy': starredBy,
                'private': _private,
                'is_private': isPrivate,
                'template': template,
                'archived': archived,
                'mode': mode,
                'exclusive': exclusive,
                'sort': sort,
                'order': order,
                'page': page,
                'limit': limit,
            },
            errors: {
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a repository
     * @returns Repository Repository
     * @throws ApiError
     */
    repoGet({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a repository
     * @returns void
     * @throws ApiError
     */
    repoDelete({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Edit a repository's properties. Only fields that are set will be changed.
     * @returns Repository Repository
     * @throws ApiError
     */
    repoEdit({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Search for repository's action jobs according filter conditions
     * @returns ActionRunJob RunJobList is a list of action run jobs
     * @throws ApiError
     */
    repoSearchRunJobs({ owner, repo, labels, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/actions/runners/jobs',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'labels': labels,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Get a repository's actions runner registration token
     * @returns RegistrationToken RegistrationToken is a string used to register a runner with a server
     * @throws ApiError
     */
    repoGetRunnerRegistrationToken({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/actions/runners/registration-token',
            path: {
                'owner': owner,
                'repo': repo,
            },
        });
    }
    /**
     * List a repository's action runs
     * @returns ListActionRunResponse ActionRunList
     * @throws ApiError
     */
    listActionRuns({ owner, repo, page, limit, event, status, runNumber, headSha, ref, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/actions/runs',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'page': page,
                'limit': limit,
                'event': event,
                'status': status,
                'run_number': runNumber,
                'head_sha': headSha,
                'ref': ref,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Get an action run
     * @returns ActionRun ActionRun
     * @throws ApiError
     */
    actionRun({ owner, repo, runId, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/actions/runs/{run_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'run_id': runId,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List an repo's actions secrets
     * @returns Secret SecretList
     * @throws ApiError
     */
    repoListActionsSecrets({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/actions/secrets',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Create or Update a secret value in a repository
     * @returns any response when creating a secret
     * @throws ApiError
     */
    updateRepoSecret({ owner, repo, secretname, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/actions/secrets/{secretname}',
            path: {
                'owner': owner,
                'repo': repo,
                'secretname': secretname,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a secret in a repository
     * @returns void
     * @throws ApiError
     */
    deleteRepoSecret({ owner, repo, secretname, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/actions/secrets/{secretname}',
            path: {
                'owner': owner,
                'repo': repo,
                'secretname': secretname,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repository's action tasks
     * @returns ActionTaskResponse TasksList
     * @throws ApiError
     */
    listActionTasks({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/actions/tasks',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                409: `APIConflict is a conflict empty response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get repo-level variables list
     * @returns ActionVariable VariableList
     * @throws ApiError
     */
    getRepoVariablesList({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/actions/variables',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a repo-level variable
     * @returns ActionVariable ActionVariable
     * @throws ApiError
     */
    getRepoVariable({ owner, repo, variablename, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/actions/variables/{variablename}',
            path: {
                'owner': owner,
                'repo': repo,
                'variablename': variablename,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update a repo-level variable
     * @returns any response when updating a repo-level variable
     * @throws ApiError
     */
    updateRepoVariable({ owner, repo, variablename, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/actions/variables/{variablename}',
            path: {
                'owner': owner,
                'repo': repo,
                'variablename': variablename,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create a repo-level variable
     * @returns any response when creating a repo-level variable
     * @throws ApiError
     */
    createRepoVariable({ owner, repo, variablename, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/actions/variables/{variablename}',
            path: {
                'owner': owner,
                'repo': repo,
                'variablename': variablename,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a repo-level variable
     * @returns void
     * @throws ApiError
     */
    deleteRepoVariable({ owner, repo, variablename, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/actions/variables/{variablename}',
            path: {
                'owner': owner,
                'repo': repo,
                'variablename': variablename,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Dispatches a workflow
     * @returns DispatchWorkflowRun DispatchWorkflowRun is a Workflow Run after dispatching
     * @throws ApiError
     */
    dispatchWorkflow({ owner, repo, workflowfilename, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/actions/workflows/{workflowfilename}/dispatches',
            path: {
                'owner': owner,
                'repo': repo,
                'workflowfilename': workflowfilename,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repository's activity feeds
     * @returns Activity ActivityFeedsList
     * @throws ApiError
     */
    repoListActivityFeeds({ owner, repo, date, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/activities/feeds',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'date': date,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get an archive of a repository
     * @returns any success
     * @throws ApiError
     */
    repoGetArchive({ owner, repo, archive, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/archive/{archive}',
            path: {
                'owner': owner,
                'repo': repo,
                'archive': archive,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Return all users that have write access and can be assigned to issues
     * @returns User UserList
     * @throws ApiError
     */
    repoGetAssignees({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/assignees',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update a repository's avatar
     * @returns void
     * @throws ApiError
     */
    repoUpdateAvatar({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/avatar',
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
     * Delete a repository's avatar
     * @returns void
     * @throws ApiError
     */
    repoDeleteAvatar({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/avatar',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List branch protections for a repository
     * @returns BranchProtection BranchProtectionList
     * @throws ApiError
     */
    repoListBranchProtection({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/branch_protections',
            path: {
                'owner': owner,
                'repo': repo,
            },
        });
    }
    /**
     * Create a branch protections for a repository
     * @returns BranchProtection BranchProtection
     * @throws ApiError
     */
    repoCreateBranchProtection({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/branch_protections',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get a specific branch protection for the repository
     * @returns BranchProtection BranchProtection
     * @throws ApiError
     */
    repoGetBranchProtection({ owner, repo, name, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/branch_protections/{name}',
            path: {
                'owner': owner,
                'repo': repo,
                'name': name,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a specific branch protection for the repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteBranchProtection({ owner, repo, name, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/branch_protections/{name}',
            path: {
                'owner': owner,
                'repo': repo,
                'name': name,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Edit a branch protections for a repository. Only fields that are set will be changed
     * @returns BranchProtection BranchProtection
     * @throws ApiError
     */
    repoEditBranchProtection({ owner, repo, name, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/branch_protections/{name}',
            path: {
                'owner': owner,
                'repo': repo,
                'name': name,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * List a repository's branches
     * @returns Branch BranchList
     * @throws ApiError
     */
    repoListBranches({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/branches',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'page': page,
                'limit': limit,
            },
        });
    }
    /**
     * Create a branch
     * @returns Branch Branch
     * @throws ApiError
     */
    repoCreateBranch({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/branches',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                403: `The branch is archived or a mirror.`,
                404: `The old branch does not exist.`,
                409: `The branch with the same name already exists.`,
                413: `QuotaExceeded`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Retrieve a specific branch from a repository, including its effective branch protection
     * @returns Branch Branch
     * @throws ApiError
     */
    repoGetBranch({ owner, repo, branch, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/branches/{branch}',
            path: {
                'owner': owner,
                'repo': repo,
                'branch': branch,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a specific branch from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteBranch({ owner, repo, branch, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/branches/{branch}',
            path: {
                'owner': owner,
                'repo': repo,
                'branch': branch,
            },
            errors: {
                403: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Update a branch
     * @returns void
     * @throws ApiError
     */
    repoUpdateBranch({ owner, repo, branch, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/branches/{branch}',
            path: {
                'owner': owner,
                'repo': repo,
                'branch': branch,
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
     * List a repository's collaborators
     * @returns User UserList
     * @throws ApiError
     */
    repoListCollaborators({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/collaborators',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Check if a user is a collaborator of a repository
     * If the user is a collaborator, return 204. If the user is not a collaborator, return 404.
     * @returns void
     * @throws ApiError
     */
    repoCheckCollaborator({ owner, repo, collaborator, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/collaborators/{collaborator}',
            path: {
                'owner': owner,
                'repo': repo,
                'collaborator': collaborator,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Add a collaborator to a repository
     * @returns void
     * @throws ApiError
     */
    repoAddCollaborator({ owner, repo, collaborator, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/collaborators/{collaborator}',
            path: {
                'owner': owner,
                'repo': repo,
                'collaborator': collaborator,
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
     * Delete a collaborator from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteCollaborator({ owner, repo, collaborator, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/collaborators/{collaborator}',
            path: {
                'owner': owner,
                'repo': repo,
                'collaborator': collaborator,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get repository permissions for a user
     * @returns RepoCollaboratorPermission RepoCollaboratorPermission
     * @throws ApiError
     */
    repoGetRepoPermissions({ owner, repo, collaborator, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/collaborators/{collaborator}/permission',
            path: {
                'owner': owner,
                'repo': repo,
                'collaborator': collaborator,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a list of all commits from a repository
     * @returns Commit CommitList
     * @throws ApiError
     */
    repoGetAllCommits({ owner, repo, sha, path, stat, verification, files, page, limit, not, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/commits',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'sha': sha,
                'path': path,
                'stat': stat,
                'verification': verification,
                'files': files,
                'page': page,
                'limit': limit,
                'not': not,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                409: `EmptyRepository`,
            },
        });
    }
    /**
     * Get a commit's combined status, by branch/tag/commit reference
     * @returns CombinedStatus CombinedStatus
     * @throws ApiError
     */
    repoGetCombinedStatusByRef({ owner, repo, ref, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/commits/{ref}/status',
            path: {
                'owner': owner,
                'repo': repo,
                'ref': ref,
            },
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a commit's statuses, by branch/tag/commit reference
     * @returns CommitStatus CommitStatusList
     * @throws ApiError
     */
    repoListStatusesByRef({ owner, repo, ref, sort, state, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/commits/{ref}/statuses',
            path: {
                'owner': owner,
                'repo': repo,
                'ref': ref,
            },
            query: {
                'sort': sort,
                'state': state,
                'page': page,
                'limit': limit,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get the pull request of the commit
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoGetCommitPullRequest({ owner, repo, sha, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/commits/{sha}/pull',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get commit comparison information
     * @returns Compare
     * @throws ApiError
     */
    repoCompareDiff({ owner, repo, basehead, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/compare/{basehead}',
            path: {
                'owner': owner,
                'repo': repo,
                'basehead': basehead,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Gets the metadata of all the entries of the root dir
     * @returns ContentsResponse ContentsListResponse
     * @throws ApiError
     */
    repoGetContentsList({ owner, repo, ref, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/contents',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'ref': ref,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Modify multiple files in a repository
     * @returns FilesResponse FilesResponse
     * @throws ApiError
     */
    repoChangeFiles({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/contents',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                403: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
                409: `APIConflict is a conflict empty response`,
                413: `QuotaExceeded`,
                422: `APIError is error format response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Gets the metadata and contents (if a file) of an entry in a repository, or a list of entries if a dir
     * @returns ContentsResponse ContentsResponse
     * @throws ApiError
     */
    repoGetContents({ owner, repo, filepath, ref, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/contents/{filepath}',
            path: {
                'owner': owner,
                'repo': repo,
                'filepath': filepath,
            },
            query: {
                'ref': ref,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update a file in a repository
     * @returns FileResponse FileResponse
     * @throws ApiError
     */
    repoUpdateFile({ owner, repo, filepath, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/contents/{filepath}',
            path: {
                'owner': owner,
                'repo': repo,
                'filepath': filepath,
            },
            body: body,
            errors: {
                403: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
                409: `APIConflict is a conflict empty response`,
                413: `QuotaExceeded`,
                422: `APIError is error format response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Create a file in a repository
     * @returns FileResponse FileResponse
     * @throws ApiError
     */
    repoCreateFile({ owner, repo, filepath, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/contents/{filepath}',
            path: {
                'owner': owner,
                'repo': repo,
                'filepath': filepath,
            },
            body: body,
            errors: {
                403: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
                409: `APIConflict is a conflict empty response`,
                413: `QuotaExceeded`,
                422: `APIError is error format response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Delete a file in a repository
     * @returns FileDeleteResponse FileDeleteResponse
     * @throws ApiError
     */
    repoDeleteFile({ owner, repo, filepath, body, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/contents/{filepath}',
            path: {
                'owner': owner,
                'repo': repo,
                'filepath': filepath,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                403: `APIError is error format response`,
                404: `APIError is error format response`,
                413: `QuotaExceeded`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Convert a mirror repo to a normal repo.
     * @returns Repository Repository
     * @throws ApiError
     */
    repoConvert({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/convert',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Apply diff patch to repository
     * @returns FileResponse FileResponse
     * @throws ApiError
     */
    repoApplyDiffPatch({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/diffpatch',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get the EditorConfig definitions of a file in a repository
     * @returns string definitions
     * @throws ApiError
     */
    repoGetEditorConfig({ owner, repo, filepath, ref, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/editorconfig/{filepath}',
            path: {
                'owner': owner,
                'repo': repo,
                'filepath': filepath,
            },
            query: {
                'ref': ref,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repository's flags
     * @returns string StringSlice
     * @throws ApiError
     */
    repoListFlags({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/flags',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Replace all flags of a repository
     * @returns void
     * @throws ApiError
     */
    repoReplaceAllFlags({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/flags',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove all flags from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteAllFlags({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/flags',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Check if a repository has a given flag
     * @returns void
     * @throws ApiError
     */
    repoCheckFlag({ owner, repo, flag, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/flags/{flag}',
            path: {
                'owner': owner,
                'repo': repo,
                'flag': flag,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a flag to a repository
     * @returns void
     * @throws ApiError
     */
    repoAddFlag({ owner, repo, flag, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/flags/{flag}',
            path: {
                'owner': owner,
                'repo': repo,
                'flag': flag,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove a flag from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteFlag({ owner, repo, flag, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/flags/{flag}',
            path: {
                'owner': owner,
                'repo': repo,
                'flag': flag,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repository's forks
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    listForks({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/forks',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Fork a repository
     * @returns Repository Repository
     * @throws ApiError
     */
    createFork({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/forks',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                409: `The repository with the same name already exists.`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Gets multiple blobs of a repository.
     * @returns GitBlob GitBlobList
     * @throws ApiError
     */
    getBlobs({ owner, repo, shas, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/blobs',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'shas': shas,
            },
            errors: {
                400: `APIError is error format response`,
            },
        });
    }
    /**
     * Gets the blob of a repository.
     * @returns GitBlob GitBlob
     * @throws ApiError
     */
    getBlob({ owner, repo, sha, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/blobs/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a single commit from a repository
     * @returns Commit Commit
     * @throws ApiError
     */
    repoGetSingleCommit({ owner, repo, sha, stat, verification, files, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/commits/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            query: {
                'stat': stat,
                'verification': verification,
                'files': files,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a commit's diff or patch
     * @returns string APIString is a string response
     * @throws ApiError
     */
    repoDownloadCommitDiffOrPatch({ owner, repo, sha, diffType, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/commits/{sha}.{diffType}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
                'diffType': diffType,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a note corresponding to a single commit from a repository
     * @returns Note Note
     * @throws ApiError
     */
    repoGetNote({ owner, repo, sha, verification, files, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/notes/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            query: {
                'verification': verification,
                'files': files,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Set a note corresponding to a single commit from a repository
     * @returns Note Note
     * @throws ApiError
     */
    repoSetNote({ owner, repo, sha, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/git/notes/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Removes a note corresponding to a single commit from a repository
     * @returns void
     * @throws ApiError
     */
    repoRemoveNote({ owner, repo, sha, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/git/notes/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get specified ref or filtered repository's refs
     * @returns Reference ReferenceList
     * @throws ApiError
     */
    repoListAllGitRefs({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/refs',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get specified ref or filtered repository's refs
     * @returns Reference ReferenceList
     * @throws ApiError
     */
    repoListGitRefs({ owner, repo, ref, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/refs/{ref}',
            path: {
                'owner': owner,
                'repo': repo,
                'ref': ref,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Gets the tag object of an annotated tag (not lightweight tags)
     * @returns AnnotatedTag AnnotatedTag
     * @throws ApiError
     */
    getAnnotatedTag({ owner, repo, sha, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/tags/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Gets the tree of a repository.
     * @returns GitTreeResponse GitTreeResponse
     * @throws ApiError
     */
    getTree({ owner, repo, sha, recursive, page, perPage, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/git/trees/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            query: {
                'recursive': recursive,
                'page': page,
                'per_page': perPage,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the hooks in a repository
     * @returns Hook HookList
     * @throws ApiError
     */
    repoListHooks({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/hooks',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Create a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    repoCreateHook({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/hooks',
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
     * List the Git hooks in a repository
     * @returns GitHook GitHookList
     * @throws ApiError
     */
    repoListGitHooks({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/hooks/git',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a Git hook
     * @returns GitHook GitHook
     * @throws ApiError
     */
    repoGetGitHook({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/hooks/git/{id}',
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
     * Delete a Git hook in a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteGitHook({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/hooks/git/{id}',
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
     * Edit a Git hook in a repository
     * @returns GitHook GitHook
     * @throws ApiError
     */
    repoEditGitHook({ owner, repo, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/hooks/git/{id}',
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
    /**
     * Get a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    repoGetHook({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/hooks/{id}',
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
     * Delete a hook in a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteHook({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/hooks/{id}',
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
     * Edit a hook in a repository
     * @returns Hook Hook
     * @throws ApiError
     */
    repoEditHook({ owner, repo, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/hooks/{id}',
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
    /**
     * Test a push webhook
     * @returns void
     * @throws ApiError
     */
    repoTestHook({ owner, repo, id, ref, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/hooks/{id}/tests',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            query: {
                'ref': ref,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Returns the issue config for a repo
     * @returns IssueConfig RepoIssueConfig
     * @throws ApiError
     */
    repoGetIssueConfig({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issue_config',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Returns the validation information for a issue config
     * @returns IssueConfigValidation RepoIssueConfigValidation
     * @throws ApiError
     */
    repoValidateIssueConfig({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issue_config/validate',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get available issue templates for a repository
     * @returns IssueTemplate IssueTemplates
     * @throws ApiError
     */
    repoGetIssueTemplates({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issue_templates',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repo's pinned issues
     * @returns Issue IssueList
     * @throws ApiError
     */
    repoListPinnedIssues({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/issues/pinned',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repository's keys
     * @returns DeployKey DeployKeyList
     * @throws ApiError
     */
    repoListKeys({ owner, repo, keyId, fingerprint, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/keys',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'key_id': keyId,
                'fingerprint': fingerprint,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a key to a repository
     * @returns DeployKey DeployKey
     * @throws ApiError
     */
    repoCreateKey({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/keys',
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
     * Get a repository's key by id
     * @returns DeployKey DeployKey
     * @throws ApiError
     */
    repoGetKey({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/keys/{id}',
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
     * Delete a key from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteKey({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/keys/{id}',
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
     * Get languages and number of bytes of code written
     * @returns number LanguageStatistics
     * @throws ApiError
     */
    repoGetLanguages({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/languages',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a file or it's LFS object from a repository
     * @returns binary Returns raw file content.
     * @throws ApiError
     */
    repoGetRawFileOrLfs({ owner, repo, filepath, ref, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/media/{filepath}',
            path: {
                'owner': owner,
                'repo': repo,
                'filepath': filepath,
            },
            query: {
                'ref': ref,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Sync a mirrored repository
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    repoMirrorSync({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/mirror-sync',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
            },
        });
    }
    /**
     * Returns if new Issue Pins are allowed
     * @returns NewIssuePinsAllowed RepoNewIssuePinsAllowed
     * @throws ApiError
     */
    repoNewPinAllowed({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/new_pin_allowed',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repo's pull requests. If a pull request is selected but fails to be retrieved for any reason, it will be a null value in the list of results.
     * @returns PullRequest PullRequestList
     * @throws ApiError
     */
    repoListPullRequests({ owner, repo, state = 'open', sort, milestone, labels, poster, page = 1, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'state': state,
                'sort': sort,
                'milestone': milestone,
                'labels': labels,
                'poster': poster,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                500: `APIError is error format response`,
            },
        });
    }
    /**
     * Create a pull request
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoCreatePullRequest({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                409: `APIError is error format response`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * List a repo's pinned pull requests
     * @returns PullRequest PullRequestList
     * @throws ApiError
     */
    repoListPinnedPullRequests({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/pinned',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a pull request by base and head
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoGetPullRequestByBaseHead({ owner, repo, base, head, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{base}/{head}',
            path: {
                'owner': owner,
                'repo': repo,
                'base': base,
                'head': head,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a pull request
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoGetPullRequest({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}',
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
     * Update a pull request. If using deadline only the date will be taken into account, and time of day ignored.
     * @returns PullRequest PullRequest
     * @throws ApiError
     */
    repoEditPullRequest({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/pulls/{index}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                409: `APIError is error format response`,
                412: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a pull request diff or patch
     * @returns string APIString is a string response
     * @throws ApiError
     */
    repoDownloadPullDiffOrPatch({ owner, repo, index, diffType, binary, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}.{diffType}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'diffType': diffType,
            },
            query: {
                'binary': binary,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get commits for a pull request
     * @returns Commit CommitList
     * @throws ApiError
     */
    repoGetPullRequestCommits({ owner, repo, index, page, limit, verification, files, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}/commits',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'page': page,
                'limit': limit,
                'verification': verification,
                'files': files,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get changed files for a pull request
     * @returns ChangedFile ChangedFileList
     * @throws ApiError
     */
    repoGetPullRequestFiles({ owner, repo, index, skipTo, whitespace, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}/files',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'skip-to': skipTo,
                'whitespace': whitespace,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Check if a pull request has been merged
     * @returns void
     * @throws ApiError
     */
    repoPullRequestIsMerged({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}/merge',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                404: `pull request has not been merged`,
            },
        });
    }
    /**
     * Merge a pull request
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    repoMergePullRequest({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls/{index}/merge',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                405: `APIEmpty is an empty response`,
                409: `APIError is error format response`,
                413: `QuotaExceeded`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Cancel the scheduled auto merge for the given pull request
     * @returns void
     * @throws ApiError
     */
    repoCancelScheduledAutoMerge({ owner, repo, index, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/pulls/{index}/merge',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Create review requests for a pull request
     * @returns PullReview PullReviewList
     * @throws ApiError
     */
    repoCreatePullReviewRequests({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls/{index}/requested_reviewers',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Cancel review requests for a pull request
     * @returns void
     * @throws ApiError
     */
    repoDeletePullReviewRequests({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/pulls/{index}/requested_reviewers',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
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
     * List all reviews for a pull request
     * @returns PullReview PullReviewList
     * @throws ApiError
     */
    repoListPullReviews({ owner, repo, index, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews',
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
     * Create a review to an pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoCreatePullReview({ owner, repo, index, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a specific review for a pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoGetPullReview({ owner, repo, index, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Submit a pending review to an pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoSubmitPullReview({ owner, repo, index, id, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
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
     * Delete a specific review from a pull request
     * @returns void
     * @throws ApiError
     */
    repoDeletePullReview({ owner, repo, index, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a specific review for a pull request
     * @returns PullReviewComment PullCommentList
     * @throws ApiError
     */
    repoGetPullReviewComments({ owner, repo, index, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/comments',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a new comment to a pull request review
     * @returns PullReviewComment PullComment
     * @throws ApiError
     */
    repoCreatePullReviewComment({ owner, repo, index, id, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/comments',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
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
     * Get a pull review comment
     * @returns PullReviewComment PullComment
     * @throws ApiError
     */
    repoGetPullReviewComment({ owner, repo, index, id, comment, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/comments/{comment}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
                'comment': comment,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a pull review comment
     * @returns void
     * @throws ApiError
     */
    repoDeletePullReviewComment({ owner, repo, index, id, comment, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/comments/{comment}',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
                'comment': comment,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Dismiss a review for a pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoDismissPullReview({ owner, repo, index, id, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/dismissals',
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
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Cancel to dismiss a review for a pull request
     * @returns PullReview PullReview
     * @throws ApiError
     */
    repoUnDismissPullReview({ owner, repo, index, id, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/undismissals',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
                'id': id,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Merge PR's baseBranch into headBranch
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    repoUpdatePullRequest({ owner, repo, index, style, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/pulls/{index}/update',
            path: {
                'owner': owner,
                'repo': repo,
                'index': index,
            },
            query: {
                'style': style,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                409: `APIError is error format response`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get all push mirrors of the repository
     * @returns PushMirror PushMirrorList
     * @throws ApiError
     */
    repoListPushMirrors({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/push_mirrors',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Set up a new push mirror in a repository
     * @returns PushMirror PushMirror
     * @throws ApiError
     */
    repoAddPushMirror({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/push_mirrors',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
            },
        });
    }
    /**
     * Sync all push mirrored repository
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    repoPushMirrorSync({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/push_mirrors-sync',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
            },
        });
    }
    /**
     * Get push mirror of the repository by remoteName
     * @returns PushMirror PushMirror
     * @throws ApiError
     */
    repoGetPushMirrorByRemoteName({ owner, repo, name, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/push_mirrors/{name}',
            path: {
                'owner': owner,
                'repo': repo,
                'name': name,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove a push mirror from a repository by remoteName
     * @returns void
     * @throws ApiError
     */
    repoDeletePushMirror({ owner, repo, name, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/push_mirrors/{name}',
            path: {
                'owner': owner,
                'repo': repo,
                'name': name,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a file from a repository
     * @returns binary Returns raw file content.
     * @throws ApiError
     */
    repoGetRawFile({ owner, repo, filepath, ref, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/raw/{filepath}',
            path: {
                'owner': owner,
                'repo': repo,
                'filepath': filepath,
            },
            query: {
                'ref': ref,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repo's releases
     * @returns Release ReleaseList
     * @throws ApiError
     */
    repoListReleases({ owner, repo, draft, preRelease, q, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/releases',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'draft': draft,
                'pre-release': preRelease,
                'q': q,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create a release
     * @returns Release Release
     * @throws ApiError
     */
    repoCreateRelease({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/releases',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                409: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Gets the most recent non-prerelease, non-draft release of a repository, sorted by created_at
     * @returns Release Release
     * @throws ApiError
     */
    repoGetLatestRelease({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/releases/latest',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a release by tag name
     * @returns Release Release
     * @throws ApiError
     */
    repoGetReleaseByTag({ owner, repo, tag, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/releases/tags/{tag}',
            path: {
                'owner': owner,
                'repo': repo,
                'tag': tag,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a release by tag name
     * @returns void
     * @throws ApiError
     */
    repoDeleteReleaseByTag({ owner, repo, tag, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/releases/tags/{tag}',
            path: {
                'owner': owner,
                'repo': repo,
                'tag': tag,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a release
     * @returns Release Release
     * @throws ApiError
     */
    repoGetRelease({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/releases/{id}',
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
     * Delete a release
     * @returns void
     * @throws ApiError
     */
    repoDeleteRelease({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/releases/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Update a release
     * @returns Release Release
     * @throws ApiError
     */
    repoEditRelease({ owner, repo, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/releases/{id}',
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
    /**
     * List release's attachments
     * @returns Attachment AttachmentList
     * @throws ApiError
     */
    repoListReleaseAttachments({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/releases/{id}/assets',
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
     * Create a release attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    repoCreateReleaseAttachment({ owner, repo, id, name, attachment, externalUrl, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/releases/{id}/assets',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            query: {
                'name': name,
            },
            formData: {
                'attachment': attachment,
                'external_url': externalUrl,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
            },
        });
    }
    /**
     * Get a release attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    repoGetReleaseAttachment({ owner, repo, id, attachmentId, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/releases/{id}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
                'attachment_id': attachmentId,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a release attachment
     * @returns void
     * @throws ApiError
     */
    repoDeleteReleaseAttachment({ owner, repo, id, attachmentId, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/releases/{id}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
                'attachment_id': attachmentId,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Edit a release attachment
     * @returns Attachment Attachment
     * @throws ApiError
     */
    repoEditReleaseAttachment({ owner, repo, id, attachmentId, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/releases/{id}/assets/{attachment_id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
                'attachment_id': attachmentId,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
            },
        });
    }
    /**
     * Return all users that can be requested to review in this repo
     * @returns User UserList
     * @throws ApiError
     */
    repoGetReviewers({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/reviewers',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get signing-key.gpg for given repository
     * @returns string GPG armored public key
     * @throws ApiError
     */
    repoSigningKey({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/signing-key.gpg',
            path: {
                'owner': owner,
                'repo': repo,
            },
        });
    }
    /**
     * List a repo's stargazers
     * @returns User UserList
     * @throws ApiError
     */
    repoListStargazers({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/stargazers',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Get a commit's statuses
     * @returns CommitStatus CommitStatusList
     * @throws ApiError
     */
    repoListStatuses({ owner, repo, sha, sort, state, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/statuses/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            query: {
                'sort': sort,
                'state': state,
                'page': page,
                'limit': limit,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create a commit status
     * @returns CommitStatus CommitStatus
     * @throws ApiError
     */
    repoCreateStatus({ owner, repo, sha, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/statuses/{sha}',
            path: {
                'owner': owner,
                'repo': repo,
                'sha': sha,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a repo's watchers
     * @returns User UserList
     * @throws ApiError
     */
    repoListSubscribers({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/subscribers',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Check if the current user is watching a repo
     * @returns WatchInfo WatchInfo
     * @throws ApiError
     */
    userCurrentCheckSubscription({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/subscription',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `User is not watching this repo or repo do not exist`,
            },
        });
    }
    /**
     * Watch a repo
     * @returns WatchInfo WatchInfo
     * @throws ApiError
     */
    userCurrentPutSubscription({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/subscription',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Unwatch a repo
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteSubscription({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/subscription',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Gets information about syncing the fork default branch with the base branch
     * @returns SyncForkInfo SyncForkInfo
     * @throws ApiError
     */
    repoSyncForkDefaultInfo({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/sync_fork',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Syncs the default branch of a fork with the base branch
     * @returns void
     * @throws ApiError
     */
    repoSyncForkDefault({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/sync_fork',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Gets information about syncing a fork branch with the base branch
     * @returns SyncForkInfo SyncForkInfo
     * @throws ApiError
     */
    repoSyncForkBranchInfo({ owner, repo, branch, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/sync_fork/{branch}',
            path: {
                'owner': owner,
                'repo': repo,
                'branch': branch,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Syncs a fork branch with the base branch
     * @returns void
     * @throws ApiError
     */
    repoSyncForkBranch({ owner, repo, branch, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/sync_fork/{branch}',
            path: {
                'owner': owner,
                'repo': repo,
                'branch': branch,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List tag protections for a repository
     * @returns TagProtection TagProtectionList
     * @throws ApiError
     */
    repoListTagProtection({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/tag_protections',
            path: {
                'owner': owner,
                'repo': repo,
            },
        });
    }
    /**
     * Create a tag protections for a repository
     * @returns TagProtection TagProtection
     * @throws ApiError
     */
    repoCreateTagProtection({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/tag_protections',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get a specific tag protection for the repository
     * @returns TagProtection TagProtection
     * @throws ApiError
     */
    repoGetTagProtection({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/tag_protections/{id}',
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
     * Delete a specific tag protection for the repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteTagProtection({ owner, repo, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/tag_protections/{id}',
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
     * Edit a tag protections for a repository. Only fields that are set will be changed
     * @returns TagProtection TagProtection
     * @throws ApiError
     */
    repoEditTagProtection({ owner, repo, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/tag_protections/{id}',
            path: {
                'owner': owner,
                'repo': repo,
                'id': id,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * List a repository's tags
     * @returns Tag TagList
     * @throws ApiError
     */
    repoListTags({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/tags',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Create a new git tag in a repository
     * @returns Tag Tag
     * @throws ApiError
     */
    repoCreateTag({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/tags',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                405: `APIEmpty is an empty response`,
                409: `APIConflict is a conflict empty response`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get the tag of a repository by tag name
     * @returns Tag Tag
     * @throws ApiError
     */
    repoGetTag({ owner, repo, tag, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/tags/{tag}',
            path: {
                'owner': owner,
                'repo': repo,
                'tag': tag,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a repository's tag by name
     * @returns void
     * @throws ApiError
     */
    repoDeleteTag({ owner, repo, tag, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/tags/{tag}',
            path: {
                'owner': owner,
                'repo': repo,
                'tag': tag,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                405: `APIEmpty is an empty response`,
                409: `APIConflict is a conflict empty response`,
                422: `APIValidationError is error format response related to input validation`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * List a repository's teams
     * @returns Team TeamList
     * @throws ApiError
     */
    repoListTeams({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/teams',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Check if a team is assigned to a repository
     * @returns Team Team
     * @throws ApiError
     */
    repoCheckTeam({ owner, repo, team, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/teams/{team}',
            path: {
                'owner': owner,
                'repo': repo,
                'team': team,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                405: `APIError is error format response`,
            },
        });
    }
    /**
     * Add a team to a repository
     * @returns void
     * @throws ApiError
     */
    repoAddTeam({ owner, repo, team, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/teams/{team}',
            path: {
                'owner': owner,
                'repo': repo,
                'team': team,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                405: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Delete a team from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteTeam({ owner, repo, team, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/teams/{team}',
            path: {
                'owner': owner,
                'repo': repo,
                'team': team,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                405: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List a repo's tracked times
     * @returns TrackedTime TrackedTimeList
     * @throws ApiError
     */
    repoTrackedTimes({ owner, repo, user, since, before, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/times',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'user': user,
                'since': since,
                'before': before,
                'page': page,
                'limit': limit,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * @deprecated
     * List a user's tracked times in a repo
     * @returns TrackedTime TrackedTimeList
     * @throws ApiError
     */
    userTrackedTimes({ owner, repo, user, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/times/{user}',
            path: {
                'owner': owner,
                'repo': repo,
                'user': user,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get list of topics that a repository has
     * @returns TopicName TopicNames
     * @throws ApiError
     */
    repoListTopics({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/topics',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Replace list of topics for a repository
     * @returns void
     * @throws ApiError
     */
    repoUpdateTopics({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/topics',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIInvalidTopicsError is error format response to invalid topics`,
            },
        });
    }
    /**
     * Add a topic to a repository
     * @returns void
     * @throws ApiError
     */
    repoAddTopic({ owner, repo, topic, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/topics/{topic}',
            path: {
                'owner': owner,
                'repo': repo,
                'topic': topic,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIInvalidTopicsError is error format response to invalid topics`,
            },
        });
    }
    /**
     * Delete a topic from a repository
     * @returns void
     * @throws ApiError
     */
    repoDeleteTopic({ owner, repo, topic, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/topics/{topic}',
            path: {
                'owner': owner,
                'repo': repo,
                'topic': topic,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIInvalidTopicsError is error format response to invalid topics`,
            },
        });
    }
    /**
     * Transfer a repo ownership
     * @returns Repository Repository
     * @throws ApiError
     */
    repoTransfer({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/transfer',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Accept a repo transfer
     * @returns Repository Repository
     * @throws ApiError
     */
    acceptRepoTransfer({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/transfer/accept',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
            },
        });
    }
    /**
     * Reject a repo transfer
     * @returns Repository Repository
     * @throws ApiError
     */
    rejectRepoTransfer({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/transfer/reject',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create a wiki page
     * @returns WikiPage WikiPage
     * @throws ApiError
     */
    repoCreateWikiPage({ owner, repo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{owner}/{repo}/wiki/new',
            path: {
                'owner': owner,
                'repo': repo,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get a wiki page
     * @returns WikiPage WikiPage
     * @throws ApiError
     */
    repoGetWikiPage({ owner, repo, pageName, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/wiki/page/{pageName}',
            path: {
                'owner': owner,
                'repo': repo,
                'pageName': pageName,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a wiki page
     * @returns void
     * @throws ApiError
     */
    repoDeleteWikiPage({ owner, repo, pageName, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/repos/{owner}/{repo}/wiki/page/{pageName}',
            path: {
                'owner': owner,
                'repo': repo,
                'pageName': pageName,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Edit a wiki page
     * @returns WikiPage WikiPage
     * @throws ApiError
     */
    repoEditWikiPage({ owner, repo, pageName, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/repos/{owner}/{repo}/wiki/page/{pageName}',
            path: {
                'owner': owner,
                'repo': repo,
                'pageName': pageName,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                413: `QuotaExceeded`,
                423: `APIRepoArchivedError is an error that is raised when an archived repo should be modified`,
            },
        });
    }
    /**
     * Get all wiki pages
     * @returns WikiPageMetaData WikiPageList
     * @throws ApiError
     */
    repoGetWikiPages({ owner, repo, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/wiki/pages',
            path: {
                'owner': owner,
                'repo': repo,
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
     * Get revisions of a wiki page
     * @returns WikiCommitList WikiCommitList
     * @throws ApiError
     */
    repoGetWikiPageRevisions({ owner, repo, pageName, page, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/wiki/revisions/{pageName}',
            path: {
                'owner': owner,
                'repo': repo,
                'pageName': pageName,
            },
            query: {
                'page': page,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create a repository using a template
     * @returns Repository Repository
     * @throws ApiError
     */
    generateRepo({ templateOwner, templateRepo, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/repos/{template_owner}/{template_repo}/generate',
            path: {
                'template_owner': templateOwner,
                'template_repo': templateRepo,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                409: `The repository with the same name already exists.`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a repository by id
     * @returns Repository Repository
     * @throws ApiError
     */
    repoGetById({ id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repositories/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Search for topics by keyword
     * @returns any SearchResults of a successful search
     * @throws ApiError
     */
    topicSearch({ q, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/topics/search',
            query: {
                'q': q,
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
     * Create a repository
     * @returns Repository Repository
     * @throws ApiError
     */
    createCurrentUserRepo({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/repos',
            body: body,
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                409: `The repository with the same name already exists.`,
                413: `QuotaExceeded`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
}
exports.RepositoryService = RepositoryService;
