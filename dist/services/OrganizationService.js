"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationService = void 0;
class OrganizationService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * @deprecated
     * Create a repository in an organization
     * @returns Repository Repository
     * @throws ApiError
     */
    createOrgRepoDeprecated({ org, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/org/{org}/repos',
            path: {
                'org': org,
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
     * List all organizations
     * @returns Organization OrganizationList
     * @throws ApiError
     */
    orgGetAll({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs',
            query: {
                'page': page,
                'limit': limit,
            },
        });
    }
    /**
     * Create an organization
     * @returns Organization Organization
     * @throws ApiError
     */
    orgCreate({ organization, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/orgs',
            body: organization,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get an organization
     * @returns Organization Organization
     * @throws ApiError
     */
    orgGet({ org, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}',
            path: {
                'org': org,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete an organization
     * @returns void
     * @throws ApiError
     */
    orgDelete({ org, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/orgs/{org}',
            path: {
                'org': org,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Edit an organization
     * @returns Organization Organization
     * @throws ApiError
     */
    orgEdit({ org, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/orgs/{org}',
            path: {
                'org': org,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIError is error format response`,
            },
        });
    }
    /**
     * Search for organization's action jobs according filter conditions
     * @returns ActionRunJob RunJobList is a list of action run jobs
     * @throws ApiError
     */
    orgSearchRunJobs({ org, labels, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/actions/runners/jobs',
            path: {
                'org': org,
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
     * Get an organization's actions runner registration token
     * @returns RegistrationToken RegistrationToken is a string used to register a runner with a server
     * @throws ApiError
     */
    orgGetRunnerRegistrationToken({ org, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/actions/runners/registration-token',
            path: {
                'org': org,
            },
        });
    }
    /**
     * List actions secrets of an organization
     * @returns Secret SecretList
     * @throws ApiError
     */
    orgListActionsSecrets({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/actions/secrets',
            path: {
                'org': org,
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
     * Create or Update a secret value in an organization
     * @returns any response when creating a secret
     * @throws ApiError
     */
    updateOrgSecret({ org, secretname, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/orgs/{org}/actions/secrets/{secretname}',
            path: {
                'org': org,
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
     * Delete a secret in an organization
     * @returns void
     * @throws ApiError
     */
    deleteOrgSecret({ org, secretname, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/orgs/{org}/actions/secrets/{secretname}',
            path: {
                'org': org,
                'secretname': secretname,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List variables of an organization
     * @returns ActionVariable VariableList
     * @throws ApiError
     */
    getOrgVariablesList({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/actions/variables',
            path: {
                'org': org,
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
     * Get organization's variable by name
     * @returns ActionVariable ActionVariable
     * @throws ApiError
     */
    getOrgVariable({ org, variablename, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/actions/variables/{variablename}',
            path: {
                'org': org,
                'variablename': variablename,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update variable in organization
     * @returns any response when updating an org-level variable
     * @throws ApiError
     */
    updateOrgVariable({ org, variablename, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/orgs/{org}/actions/variables/{variablename}',
            path: {
                'org': org,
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
     * Create a new variable in organization
     * @returns any response when creating an org-level variable
     * @throws ApiError
     */
    createOrgVariable({ org, variablename, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/orgs/{org}/actions/variables/{variablename}',
            path: {
                'org': org,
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
     * Delete organization's variable by name
     * @returns void
     * @throws ApiError
     */
    deleteOrgVariable({ org, variablename, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/orgs/{org}/actions/variables/{variablename}',
            path: {
                'org': org,
                'variablename': variablename,
            },
            errors: {
                400: `APIError is error format response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List an organization's activity feeds
     * @returns Activity ActivityFeedsList
     * @throws ApiError
     */
    orgListActivityFeeds({ org, date, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/activities/feeds',
            path: {
                'org': org,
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
     * Update an organization's avatar
     * @returns void
     * @throws ApiError
     */
    orgUpdateAvatar({ org, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/orgs/{org}/avatar',
            path: {
                'org': org,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete an organization's avatar. It will be replaced by a default one
     * @returns void
     * @throws ApiError
     */
    orgDeleteAvatar({ org, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/orgs/{org}/avatar',
            path: {
                'org': org,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Blocks a user from the organization
     * @returns void
     * @throws ApiError
     */
    orgBlockUser({ org, username, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/orgs/{org}/block/{username}',
            path: {
                'org': org,
                'username': username,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List an organization's webhooks
     * @returns Hook HookList
     * @throws ApiError
     */
    orgListHooks({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/hooks',
            path: {
                'org': org,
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
    orgCreateHook({ org, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/orgs/{org}/hooks',
            path: {
                'org': org,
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
    orgGetHook({ org, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/hooks/{id}',
            path: {
                'org': org,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a hook
     * @returns void
     * @throws ApiError
     */
    orgDeleteHook({ org, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/orgs/{org}/hooks/{id}',
            path: {
                'org': org,
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    orgEditHook({ org, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/orgs/{org}/hooks/{id}',
            path: {
                'org': org,
                'id': id,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List an organization's labels
     * @returns Label LabelList
     * @throws ApiError
     */
    orgListLabels({ org, sort, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/labels',
            path: {
                'org': org,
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
     * Create a label for an organization
     * @returns Label Label
     * @throws ApiError
     */
    orgCreateLabel({ org, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/orgs/{org}/labels',
            path: {
                'org': org,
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
    orgGetLabel({ org, id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/labels/{id}',
            path: {
                'org': org,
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
    orgDeleteLabel({ org, id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/orgs/{org}/labels/{id}',
            path: {
                'org': org,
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
    orgEditLabel({ org, id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/orgs/{org}/labels/{id}',
            path: {
                'org': org,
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
     * List the organization's blocked users
     * @returns BlockedUser BlockedUserList
     * @throws ApiError
     */
    orgListBlockedUsers({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/list_blocked',
            path: {
                'org': org,
            },
            query: {
                'page': page,
                'limit': limit,
            },
        });
    }
    /**
     * List an organization's members
     * @returns User UserList
     * @throws ApiError
     */
    orgListMembers({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/members',
            path: {
                'org': org,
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
     * Check if a user is a member of an organization
     * @returns void
     * @throws ApiError
     */
    orgIsMember({ org, username, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/members/{username}',
            path: {
                'org': org,
                'username': username,
            },
            errors: {
                303: `redirection to /orgs/{org}/public_members/{username}`,
                404: `user is not a member`,
            },
        });
    }
    /**
     * Remove a member from an organization
     * @returns void
     * @throws ApiError
     */
    orgDeleteMember({ org, username, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/orgs/{org}/members/{username}',
            path: {
                'org': org,
                'username': username,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List an organization's public members
     * @returns User UserList
     * @throws ApiError
     */
    orgListPublicMembers({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/public_members',
            path: {
                'org': org,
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
     * Check if a user is a public member of an organization
     * @returns void
     * @throws ApiError
     */
    orgIsPublicMember({ org, username, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/public_members/{username}',
            path: {
                'org': org,
                'username': username,
            },
            errors: {
                404: `user is not a public member`,
            },
        });
    }
    /**
     * Publicize a user's membership
     * @returns void
     * @throws ApiError
     */
    orgPublicizeMember({ org, username, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/orgs/{org}/public_members/{username}',
            path: {
                'org': org,
                'username': username,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Conceal a user's membership
     * @returns void
     * @throws ApiError
     */
    orgConcealMember({ org, username, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/orgs/{org}/public_members/{username}',
            path: {
                'org': org,
                'username': username,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get quota information for an organization
     * @returns QuotaInfo QuotaInfo
     * @throws ApiError
     */
    orgGetQuota({ org, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/quota',
            path: {
                'org': org,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the artifacts affecting the organization's quota
     * @returns QuotaUsedArtifactList QuotaUsedArtifactList
     * @throws ApiError
     */
    orgListQuotaArtifacts({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/quota/artifacts',
            path: {
                'org': org,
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
     * List the attachments affecting the organization's quota
     * @returns QuotaUsedAttachmentList QuotaUsedAttachmentList
     * @throws ApiError
     */
    orgListQuotaAttachments({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/quota/attachments',
            path: {
                'org': org,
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
     * Check if the organization is over quota for a given subject
     * @returns boolean Returns true if the action is accepted.
     * @throws ApiError
     */
    orgCheckQuota({ org, subject, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/quota/check',
            path: {
                'org': org,
            },
            query: {
                'subject': subject,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List the packages affecting the organization's quota
     * @returns QuotaUsedPackageList QuotaUsedPackageList
     * @throws ApiError
     */
    orgListQuotaPackages({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/quota/packages',
            path: {
                'org': org,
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
     * Rename an organization
     * @returns void
     * @throws ApiError
     */
    renameOrg({ org, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/orgs/{org}/rename',
            path: {
                'org': org,
            },
            body: body,
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List an organization's repos
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    orgListRepos({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/repos',
            path: {
                'org': org,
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
     * Create a repository in an organization
     * @returns Repository Repository
     * @throws ApiError
     */
    createOrgRepo({ org, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/orgs/{org}/repos',
            path: {
                'org': org,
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
     * List an organization's teams
     * @returns Team TeamList
     * @throws ApiError
     */
    orgListTeams({ org, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/teams',
            path: {
                'org': org,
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
     * Create a team
     * @returns Team Team
     * @throws ApiError
     */
    orgCreateTeam({ org, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/orgs/{org}/teams',
            path: {
                'org': org,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Search for teams within an organization
     * @returns any SearchResults of a successful search
     * @throws ApiError
     */
    teamSearch({ org, q, includeDesc, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/orgs/{org}/teams/search',
            path: {
                'org': org,
            },
            query: {
                'q': q,
                'include_desc': includeDesc,
                'page': page,
                'limit': limit,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Unblock a user from the organization
     * @returns void
     * @throws ApiError
     */
    orgUnblockUser({ org, username, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/orgs/{org}/unblock/{username}',
            path: {
                'org': org,
                'username': username,
            },
            errors: {
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a team
     * @returns Team Team
     * @throws ApiError
     */
    orgGetTeam({ id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/teams/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a team
     * @returns void
     * @throws ApiError
     */
    orgDeleteTeam({ id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/teams/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Edit a team
     * @returns Team Team
     * @throws ApiError
     */
    orgEditTeam({ id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/teams/{id}',
            path: {
                'id': id,
            },
            body: body,
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a team's activity feeds
     * @returns Activity ActivityFeedsList
     * @throws ApiError
     */
    orgListTeamActivityFeeds({ id, date, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/teams/{id}/activities/feeds',
            path: {
                'id': id,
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
     * List a team's members
     * @returns User UserList
     * @throws ApiError
     */
    orgListTeamMembers({ id, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/teams/{id}/members',
            path: {
                'id': id,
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
     * List a particular member of team
     * @returns User User
     * @throws ApiError
     */
    orgListTeamMember({ id, username, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/teams/{id}/members/{username}',
            path: {
                'id': id,
                'username': username,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a team member
     * @returns void
     * @throws ApiError
     */
    orgAddTeamMember({ id, username, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/teams/{id}/members/{username}',
            path: {
                'id': id,
                'username': username,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove a team member
     * @returns void
     * @throws ApiError
     */
    orgRemoveTeamMember({ id, username, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/teams/{id}/members/{username}',
            path: {
                'id': id,
                'username': username,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a team's repos
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    orgListTeamRepos({ id, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/teams/{id}/repos',
            path: {
                'id': id,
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
     * List a particular repo of team
     * @returns Repository Repository
     * @throws ApiError
     */
    orgListTeamRepo({ id, org, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/teams/{id}/repos/{org}/{repo}',
            path: {
                'id': id,
                'org': org,
                'repo': repo,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Add a repository to a team
     * @returns void
     * @throws ApiError
     */
    orgAddTeamRepository({ id, org, repo, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/teams/{id}/repos/{org}/{repo}',
            path: {
                'id': id,
                'org': org,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove a repository from a team
     * This does not delete the repository, it only removes the repository from the team.
     * @returns void
     * @throws ApiError
     */
    orgRemoveTeamRepository({ id, org, repo, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/teams/{id}/repos/{org}/{repo}',
            path: {
                'id': id,
                'org': org,
                'repo': repo,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the current user's organizations
     * @returns Organization OrganizationList
     * @throws ApiError
     */
    orgListCurrentUserOrgs({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/orgs',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a user's organizations
     * @returns Organization OrganizationList
     * @throws ApiError
     */
    orgListUserOrgs({ username, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/orgs',
            path: {
                'username': username,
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
     * Get user permissions in organization
     * @returns OrganizationPermissions OrganizationPermissions
     * @throws ApiError
     */
    orgGetUserPermissions({ username, org, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/orgs/{org}/permissions',
            path: {
                'username': username,
                'org': org,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
}
exports.OrganizationService = OrganizationService;
