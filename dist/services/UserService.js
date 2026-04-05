"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
class UserService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * Get the authenticated user
     * @returns User User
     * @throws ApiError
     */
    userGetCurrent() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user',
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Search for user's action jobs according filter conditions
     * @returns ActionRunJob RunJobList is a list of action run jobs
     * @throws ApiError
     */
    userSearchRunJobs({ labels, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/actions/runners/jobs',
            query: {
                'labels': labels,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Get an user's actions runner registration token
     * @returns RegistrationToken RegistrationToken is a string used to register a runner with a server
     * @throws ApiError
     */
    userGetRunnerRegistrationToken() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/actions/runners/registration-token',
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Create or Update a secret value in a user scope
     * @returns any response when creating a secret
     * @throws ApiError
     */
    updateUserSecret({ secretname, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/user/actions/secrets/{secretname}',
            path: {
                'secretname': secretname,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a secret in a user scope
     * @returns void
     * @throws ApiError
     */
    deleteUserSecret({ secretname, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/actions/secrets/{secretname}',
            path: {
                'secretname': secretname,
            },
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get the user-level list of variables which is created by current doer
     * @returns ActionVariable VariableList
     * @throws ApiError
     */
    getUserVariablesList({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/actions/variables',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a user-level variable which is created by current doer
     * @returns ActionVariable ActionVariable
     * @throws ApiError
     */
    getUserVariable({ variablename, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/actions/variables/{variablename}',
            path: {
                'variablename': variablename,
            },
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update a user-level variable which is created by current doer
     * @returns any response when updating a variable
     * @throws ApiError
     */
    updateUserVariable({ variablename, body, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/user/actions/variables/{variablename}',
            path: {
                'variablename': variablename,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Create a user-level variable
     * @returns any response when creating a variable
     * @throws ApiError
     */
    createUserVariable({ variablename, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/actions/variables/{variablename}',
            path: {
                'variablename': variablename,
            },
            body: body,
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a user-level variable which is created by current doer
     * @returns any response when deleting a variable
     * @throws ApiError
     */
    deleteUserVariable({ variablename, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/actions/variables/{variablename}',
            path: {
                'variablename': variablename,
            },
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the authenticated user's oauth2 applications
     * @returns OAuth2Application OAuth2ApplicationList represents a list of OAuth2 applications.
     * @throws ApiError
     */
    userGetOAuth2Applications({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/applications/oauth2',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Creates a new OAuth2 application
     * @returns OAuth2Application OAuth2Application
     * @throws ApiError
     */
    userCreateOAuth2Application({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/applications/oauth2',
            body: body,
            errors: {
                400: `APIError is error format response`,
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Get an OAuth2 application
     * @returns OAuth2Application OAuth2Application
     * @throws ApiError
     */
    userGetOAuth2Application({ id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/applications/oauth2/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete an OAuth2 application
     * @returns void
     * @throws ApiError
     */
    userDeleteOAuth2Application({ id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/applications/oauth2/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update an OAuth2 application, this includes regenerating the client secret
     * @returns OAuth2Application OAuth2Application
     * @throws ApiError
     */
    userUpdateOAuth2Application({ id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/user/applications/oauth2/{id}',
            path: {
                'id': id,
            },
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Update avatar of the current user
     * @returns void
     * @throws ApiError
     */
    userUpdateAvatar({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/avatar',
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Delete avatar of the current user. It will be replaced by a default one
     * @returns void
     * @throws ApiError
     */
    userDeleteAvatar() {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/avatar',
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Blocks a user from the doer
     * @returns void
     * @throws ApiError
     */
    userBlockUser({ username, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/user/block/{username}',
            path: {
                'username': username,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List all email addresses of the current user
     * @returns Email EmailList
     * @throws ApiError
     */
    userListEmails() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/emails',
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Add an email addresses to the current user's account
     * @returns Email EmailList
     * @throws ApiError
     */
    userAddEmail({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/emails',
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Delete email addresses from the current user's account
     * @returns void
     * @throws ApiError
     */
    userDeleteEmail({ body, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/emails',
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the authenticated user's followers
     * @returns User UserList
     * @throws ApiError
     */
    userCurrentListFollowers({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/followers',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List the users that the authenticated user is following
     * @returns User UserList
     * @throws ApiError
     */
    userCurrentListFollowing({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/following',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Check whether a user is followed by the authenticated user
     * @returns void
     * @throws ApiError
     */
    userCurrentCheckFollowing({ username, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/following/{username}',
            path: {
                'username': username,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Follow a user
     * @returns void
     * @throws ApiError
     */
    userCurrentPutFollow({ username, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/user/following/{username}',
            path: {
                'username': username,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Unfollow a user
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteFollow({ username, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/following/{username}',
            path: {
                'username': username,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get a Token to verify
     * @returns string APIString is a string response
     * @throws ApiError
     */
    getVerificationToken() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/gpg_key_token',
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Verify a GPG key
     * @returns GPGKey GPGKey
     * @throws ApiError
     */
    userVerifyGpgKey({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/gpg_key_verify',
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List the authenticated user's GPG keys
     * @returns GPGKey GPGKeyList
     * @throws ApiError
     */
    userCurrentListGpgKeys({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/gpg_keys',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Add a GPG public key to current user's account
     * @returns GPGKey GPGKey
     * @throws ApiError
     */
    userCurrentPostGpgKey({ form, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/gpg_keys',
            body: form,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a GPG key
     * @returns GPGKey GPGKey
     * @throws ApiError
     */
    userCurrentGetGpgKey({ id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/gpg_keys/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Remove a GPG public key from current user's account
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteGpgKey({ id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/gpg_keys/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the authenticated user's webhooks
     * @returns Hook HookList
     * @throws ApiError
     */
    userListHooks({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/hooks',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Create a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    userCreateHook({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/hooks',
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Get a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    userGetHook({ id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/hooks/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Delete a hook
     * @returns void
     * @throws ApiError
     */
    userDeleteHook({ id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/hooks/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Update a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    userEditHook({ id, body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/user/hooks/{id}',
            path: {
                'id': id,
            },
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List the authenticated user's public keys
     * @returns PublicKey PublicKeyList
     * @throws ApiError
     */
    userCurrentListKeys({ fingerprint, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/keys',
            query: {
                'fingerprint': fingerprint,
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Create a public key
     * @returns PublicKey PublicKey
     * @throws ApiError
     */
    userCurrentPostKey({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/keys',
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Get a public key
     * @returns PublicKey PublicKey
     * @throws ApiError
     */
    userCurrentGetKey({ id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/keys/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a public key
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteKey({ id, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/keys/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the authenticated user's blocked users
     * @returns BlockedUser BlockedUserList
     * @throws ApiError
     */
    userListBlockedUsers({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/list_blocked',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Get quota information for the authenticated user
     * @returns QuotaInfo QuotaInfo
     * @throws ApiError
     */
    userGetQuota() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/quota',
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List the artifacts affecting the authenticated user's quota
     * @returns QuotaUsedArtifactList QuotaUsedArtifactList
     * @throws ApiError
     */
    userListQuotaArtifacts({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/quota/artifacts',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List the attachments affecting the authenticated user's quota
     * @returns QuotaUsedAttachmentList QuotaUsedAttachmentList
     * @throws ApiError
     */
    userListQuotaAttachments({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/quota/attachments',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Check if the authenticated user is over quota for a given subject
     * @returns boolean Returns true if the action is accepted.
     * @throws ApiError
     */
    userCheckQuota({ subject, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/quota/check',
            query: {
                'subject': subject,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * List the packages affecting the authenticated user's quota
     * @returns QuotaUsedPackageList QuotaUsedPackageList
     * @throws ApiError
     */
    userListQuotaPackages({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/quota/packages',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List the repos that the authenticated user owns
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userCurrentListRepos({ page, limit, orderBy, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/repos',
            query: {
                'page': page,
                'limit': limit,
                'order_by': orderBy,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                422: `APIValidationError is error format response related to input validation`,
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
    /**
     * Get current user's account settings
     * @returns UserSettings UserSettings
     * @throws ApiError
     */
    getUserSettings() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/settings',
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Update settings in current user's account
     * @returns UserSettings UserSettings
     * @throws ApiError
     */
    updateUserSettings({ body, }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/user/settings',
            body: body,
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * The repos that the authenticated user has starred
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userCurrentListStarred({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/starred',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Whether the authenticated is starring the repo
     * @returns void
     * @throws ApiError
     */
    userCurrentCheckStarring({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/starred/{owner}/{repo}',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Star the given repo
     * @returns void
     * @throws ApiError
     */
    userCurrentPutStar({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/user/starred/{owner}/{repo}',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Unstar the given repo
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteStar({ owner, repo, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/user/starred/{owner}/{repo}',
            path: {
                'owner': owner,
                'repo': repo,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Get list of all existing stopwatches
     * @returns StopWatch StopWatchList
     * @throws ApiError
     */
    userGetStopWatches({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/stopwatches',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List repositories watched by the authenticated user
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userCurrentListSubscriptions({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/subscriptions',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List all the teams a user belongs to
     * @returns Team TeamList
     * @throws ApiError
     */
    userListTeams({ page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/teams',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * List the current user's tracked times
     * @returns TrackedTime TrackedTimeList
     * @throws ApiError
     */
    userCurrentTrackedTimes({ page, limit, since, before, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/user/times',
            query: {
                'page': page,
                'limit': limit,
                'since': since,
                'before': before,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
    /**
     * Unblocks a user from the doer
     * @returns void
     * @throws ApiError
     */
    userUnblockUser({ username, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/user/unblock/{username}',
            path: {
                'username': username,
            },
            errors: {
                401: `APIUnauthorizedError is a unauthorized error response`,
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Search for users
     * @returns any SearchResults of a successful search
     * @throws ApiError
     */
    userSearch({ q, uid, sort, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/search',
            query: {
                'q': q,
                'uid': uid,
                'sort': sort,
                'page': page,
                'limit': limit,
            },
        });
    }
    /**
     * Get a user
     * @returns User User
     * @throws ApiError
     */
    userGet({ username, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}',
            path: {
                'username': username,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List a user's activity feeds
     * @returns Activity ActivityFeedsList
     * @throws ApiError
     */
    userListActivityFeeds({ username, onlyPerformedBy, date, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/activities/feeds',
            path: {
                'username': username,
            },
            query: {
                'only-performed-by': onlyPerformedBy,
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
     * List the given user's followers
     * @returns User UserList
     * @throws ApiError
     */
    userListFollowers({ username, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/followers',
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
     * List the users that the given user is following
     * @returns User UserList
     * @throws ApiError
     */
    userListFollowing({ username, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/following',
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
     * Check if one user is following another user
     * @returns void
     * @throws ApiError
     */
    userCheckFollowing({ username, target, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/following/{target}',
            path: {
                'username': username,
                'target': target,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the given user's GPG keys
     * @returns GPGKey GPGKeyList
     * @throws ApiError
     */
    userListGpgKeys({ username, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/gpg_keys',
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
     * Get a user's heatmap
     * @returns UserHeatmapData UserHeatmapData
     * @throws ApiError
     */
    userGetHeatmapData({ username, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/heatmap',
            path: {
                'username': username,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List the given user's public keys
     * @returns PublicKey PublicKeyList
     * @throws ApiError
     */
    userListKeys({ username, fingerprint, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/keys',
            path: {
                'username': username,
            },
            query: {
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
     * List the repos owned by the given user
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userListRepos({ username, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/repos',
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
     * The repos that the given user has starred
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userListStarred({ username, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/starred',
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
     * List the repositories watched by a user
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userListSubscriptions({ username, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/subscriptions',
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
     * List the specified user's access tokens
     * @returns AccessToken AccessTokenList represents a list of API access token.
     * @throws ApiError
     */
    userGetTokens({ username, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/users/{username}/tokens',
            path: {
                'username': username,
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
     * Generate an access token for the specified user
     * @returns AccessToken AccessToken represents an API access token.
     * @throws ApiError
     */
    userCreateToken({ username, body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/users/{username}/tokens',
            path: {
                'username': username,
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
     * Delete an access token from the specified user's account
     * @returns void
     * @throws ApiError
     */
    userDeleteAccessToken({ username, token, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/users/{username}/tokens/{token}',
            path: {
                'username': username,
                'token': token,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
                422: `APIError is error format response`,
            },
        });
    }
}
exports.UserService = UserService;
