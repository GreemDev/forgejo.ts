"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
class AdminService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * List cron tasks
     * @returns Cron CronList
     * @throws ApiError
     */
    adminCronList({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/cron',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Run cron task
     * @returns void
     * @throws ApiError
     */
    adminCronRun({ task, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/cron/{task}',
            path: {
                'task': task,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List all users' email addresses
     * @returns Email EmailList
     * @throws ApiError
     */
    adminGetAllEmails({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/emails',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Search users' email addresses
     * @returns Email EmailList
     * @throws ApiError
     */
    adminSearchEmails({ q, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/emails/search',
            query: {
                'q': q,
                'page': page,
                'limit': limit,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List global (system) webhooks
     * @returns Hook HookList
     * @throws ApiError
     */
    adminListHooks({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/hooks',
            query: {
                'page': page,
                'limit': limit,
            },
        });
    }
    /**
     * Create a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    adminCreateHook({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/hooks',
            body: body,
        });
    }
    /**
     * Get a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    adminGetHook({ id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/hooks/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Delete a hook
     * @returns void
     * @throws ApiError
     */
    adminDeleteHook({ id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/hooks/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    adminEditHook({ id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/admin/hooks/{id}',
            path: {
                'id': id,
            },
            body: body,
        });
    }
    /**
     * List all organizations
     * @returns Organization OrganizationList
     * @throws ApiError
     */
    adminGetAllOrgs({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/orgs',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List the available quota groups
     * @returns QuotaGroupList QuotaGroupList
     * @throws ApiError
     */
    adminListQuotaGroups() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/quota/groups',
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Create a new quota group
     * @returns QuotaGroup QuotaGroup
     * @throws ApiError
     */
    adminCreateQuotaGroup({ group, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/quota/groups',
            body: group,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                409: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get information about the quota group
     * @returns QuotaGroup QuotaGroup
     * @throws ApiError
     */
    adminGetQuotaGroup({ quotagroup, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/quota/groups/{quotagroup}',
            path: {
                'quotagroup': quotagroup,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a quota group
     * @returns void
     * @throws ApiError
     */
    adminDeleteQuotaGroup({ quotagroup, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/quota/groups/{quotagroup}',
            path: {
                'quotagroup': quotagroup,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Adds a rule to a quota group
     * @returns void
     * @throws ApiError
     */
    adminAddRuleToQuotaGroup({ quotagroup, quotarule, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/admin/quota/groups/{quotagroup}/rules/{quotarule}',
            path: {
                'quotagroup': quotagroup,
                'quotarule': quotarule,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                409: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Removes a rule from a quota group
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    adminRemoveRuleFromQuotaGroup({ quotagroup, quotarule, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/quota/groups/{quotagroup}/rules/{quotarule}',
            path: {
                'quotagroup': quotagroup,
                'quotarule': quotarule,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List users in a quota group
     * @returns User UserList
     * @throws ApiError
     */
    adminListUsersInQuotaGroup({ quotagroup, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/quota/groups/{quotagroup}/users',
            path: {
                'quotagroup': quotagroup,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a user to a quota group
     * @returns void
     * @throws ApiError
     */
    adminAddUserToQuotaGroup({ quotagroup, username, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/admin/quota/groups/{quotagroup}/users/{username}',
            path: {
                'quotagroup': quotagroup,
                'username': username,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                409: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Remove a user from a quota group
     * @returns void
     * @throws ApiError
     */
    adminRemoveUserFromQuotaGroup({ quotagroup, username, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/quota/groups/{quotagroup}/users/{username}',
            path: {
                'quotagroup': quotagroup,
                'username': username,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the available quota rules
     * @returns QuotaRuleInfo QuotaRuleInfoList
     * @throws ApiError
     */
    adminListQuotaRules() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/quota/rules',
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Create a new quota rule
     * @returns QuotaRuleInfo QuotaRuleInfo
     * @throws ApiError
     */
    adminCreateQuotaRule({ rule, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/quota/rules',
            body: rule,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                409: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get information about a quota rule
     * @returns QuotaRuleInfo QuotaRuleInfo
     * @throws ApiError
     */
    adminGetQuotaRule({ quotarule, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/quota/rules/{quotarule}',
            path: {
                'quotarule': quotarule,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Deletes a quota rule
     * @returns void
     * @throws ApiError
     */
    adminDeleteQuotaRule({ quotarule, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/quota/rules/{quotarule}',
            path: {
                'quotarule': quotarule,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Change an existing quota rule
     * @returns QuotaRuleInfo QuotaRuleInfo
     * @throws ApiError
     */
    adminEditQuotaRule({ quotarule, rule, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/admin/quota/rules/{quotarule}',
            path: {
                'quotarule': quotarule,
            },
            body: rule,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Search action jobs according filter conditions
     * @returns ActionRunJob RunJobList is a list of action run jobs
     * @throws ApiError
     */
    adminSearchRunJobs({ labels, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/runners/jobs',
            query: {
                'labels': labels,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Get an global actions runner registration token
     * @returns RegistrationToken RegistrationToken is a string used to register a runner with a server
     * @throws ApiError
     */
    adminGetRunnerRegistrationToken() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/runners/registration-token',
        });
    }
    /**
     * List unadopted repositories
     * @returns string StringSlice
     * @throws ApiError
     */
    adminUnadoptedList({ page, limit, pattern, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/unadopted',
            query: {
                'page': page,
                'limit': limit,
                'pattern': pattern,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Adopt unadopted files as a repository
     * @returns void
     * @throws ApiError
     */
    adminAdoptRepository({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/unadopted/{owner}/{repo}',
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
     * Delete unadopted files
     * @returns void
     * @throws ApiError
     */
    adminDeleteUnadoptedRepository({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/unadopted/{owner}/{repo}',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Search users according filter conditions
     * @returns User UserList
     * @throws ApiError
     */
    adminSearchUsers({ sourceId, loginName, sort, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/users',
            query: {
                'source_id': sourceId,
                'login_name': loginName,
                'sort': sort,
                'page': page,
                'limit': limit,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Create a user account
     * @returns User User
     * @throws ApiError
     */
    adminCreateUser({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/users',
            body: body,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Delete user account
     * @returns void
     * @throws ApiError
     */
    adminDeleteUser({ username, purge, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/users/{username}',
            path: {
                'username': username,
            },
            query: {
                'purge': purge,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Edit an existing user
     * @returns User User
     * @throws ApiError
     */
    adminEditUser({ username, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/admin/users/{username}',
            path: {
                'username': username,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List all email addresses for a user
     * @returns Email EmailList
     * @throws ApiError
     */
    adminListUserEmails({ username, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/users/{username}/emails',
            path: {
                'username': username,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete email addresses from a user's account
     * @returns void
     * @throws ApiError
     */
    adminDeleteUserEmails({ username, body, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/users/{username}/emails',
            path: {
                'username': username,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Add an SSH public key to user's account
     * @returns PublicKey PublicKey
     * @throws ApiError
     */
    adminCreatePublicKey({ username, key, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/users/{username}/keys',
            path: {
                'username': username,
            },
            body: key,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Remove a public key from user's account
     * @returns void
     * @throws ApiError
     */
    adminDeleteUserPublicKey({ username, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/admin/users/{username}/keys/{id}',
            path: {
                'username': username,
                'id': id,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create an organization
     * @returns Organization Organization
     * @throws ApiError
     */
    adminCreateOrg({ username, organization, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/users/{username}/orgs',
            path: {
                'username': username,
            },
            body: organization,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get the user's quota info
     * @returns QuotaInfo QuotaInfo
     * @throws ApiError
     */
    adminGetUserQuota({ username, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/admin/users/{username}/quota',
            path: {
                'username': username,
            },
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Set the user's quota groups to a given list.
     * @returns void
     * @throws ApiError
     */
    adminSetUserQuotaGroups({ username, groups, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/users/{username}/quota/groups',
            path: {
                'username': username,
            },
            body: groups,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Rename a user
     * @returns void
     * @throws ApiError
     */
    adminRenameUser({ username, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/users/{username}/rename',
            path: {
                'username': username,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Create a repository on behalf of a user
     * @returns Repository Repository
     * @throws ApiError
     */
    adminCreateRepo({ username, repository, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/admin/users/{username}/repos',
            path: {
                'username': username,
            },
            body: repository,
            errors: {
                400: `APIError is error format response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                409: `APIError is error format response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
}
exports.AdminService = AdminService;
