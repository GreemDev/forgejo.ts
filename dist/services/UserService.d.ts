import type { AccessToken } from '../models/AccessToken';
import type { ActionRunJob } from '../models/ActionRunJob';
import type { ActionVariable } from '../models/ActionVariable';
import type { Activity } from '../models/Activity';
import type { BlockedUser } from '../models/BlockedUser';
import type { CreateAccessTokenOption } from '../models/CreateAccessTokenOption';
import type { CreateEmailOption } from '../models/CreateEmailOption';
import type { CreateGPGKeyOption } from '../models/CreateGPGKeyOption';
import type { CreateHookOption } from '../models/CreateHookOption';
import type { CreateKeyOption } from '../models/CreateKeyOption';
import type { CreateOAuth2ApplicationOptions } from '../models/CreateOAuth2ApplicationOptions';
import type { CreateOrUpdateSecretOption } from '../models/CreateOrUpdateSecretOption';
import type { CreateRepoOption } from '../models/CreateRepoOption';
import type { CreateVariableOption } from '../models/CreateVariableOption';
import type { DeleteEmailOption } from '../models/DeleteEmailOption';
import type { EditHookOption } from '../models/EditHookOption';
import type { Email } from '../models/Email';
import type { GPGKey } from '../models/GPGKey';
import type { Hook } from '../models/Hook';
import type { OAuth2Application } from '../models/OAuth2Application';
import type { PublicKey } from '../models/PublicKey';
import type { QuotaInfo } from '../models/QuotaInfo';
import type { QuotaUsedArtifactList } from '../models/QuotaUsedArtifactList';
import type { QuotaUsedAttachmentList } from '../models/QuotaUsedAttachmentList';
import type { QuotaUsedPackageList } from '../models/QuotaUsedPackageList';
import type { RegistrationToken } from '../models/RegistrationToken';
import type { Repository } from '../models/Repository';
import type { StopWatch } from '../models/StopWatch';
import type { Team } from '../models/Team';
import type { TrackedTime } from '../models/TrackedTime';
import type { UpdateUserAvatarOption } from '../models/UpdateUserAvatarOption';
import type { UpdateVariableOption } from '../models/UpdateVariableOption';
import type { User } from '../models/User';
import type { UserHeatmapData } from '../models/UserHeatmapData';
import type { UserSettings } from '../models/UserSettings';
import type { UserSettingsOptions } from '../models/UserSettingsOptions';
import type { VerifyGPGKeyOption } from '../models/VerifyGPGKeyOption';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class UserService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * Get the authenticated user
     * @returns User User
     * @throws ApiError
     */
    userGetCurrent(): CancelablePromise<User>;
    /**
     * Search for user's action jobs according filter conditions
     * @returns ActionRunJob RunJobList is a list of action run jobs
     * @throws ApiError
     */
    userSearchRunJobs({ labels, }: {
        /**
         * a comma separated list of run job labels to search for
         */
        labels?: string;
    }): CancelablePromise<Array<ActionRunJob>>;
    /**
     * Get an user's actions runner registration token
     * @returns RegistrationToken RegistrationToken is a string used to register a runner with a server
     * @throws ApiError
     */
    userGetRunnerRegistrationToken(): CancelablePromise<RegistrationToken>;
    /**
     * Create or Update a secret value in a user scope
     * @returns any response when creating a secret
     * @throws ApiError
     */
    updateUserSecret({ secretname, body, }: {
        /**
         * name of the secret
         */
        secretname: string;
        body?: CreateOrUpdateSecretOption;
    }): CancelablePromise<any>;
    /**
     * Delete a secret in a user scope
     * @returns void
     * @throws ApiError
     */
    deleteUserSecret({ secretname, }: {
        /**
         * name of the secret
         */
        secretname: string;
    }): CancelablePromise<void>;
    /**
     * Get the user-level list of variables which is created by current doer
     * @returns ActionVariable VariableList
     * @throws ApiError
     */
    getUserVariablesList({ page, limit, }: {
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
     * Get a user-level variable which is created by current doer
     * @returns ActionVariable ActionVariable
     * @throws ApiError
     */
    getUserVariable({ variablename, }: {
        /**
         * name of the variable
         */
        variablename: string;
    }): CancelablePromise<ActionVariable>;
    /**
     * Update a user-level variable which is created by current doer
     * @returns any response when updating a variable
     * @throws ApiError
     */
    updateUserVariable({ variablename, body, }: {
        /**
         * name of the variable
         */
        variablename: string;
        body?: UpdateVariableOption;
    }): CancelablePromise<any>;
    /**
     * Create a user-level variable
     * @returns any response when creating a variable
     * @throws ApiError
     */
    createUserVariable({ variablename, body, }: {
        /**
         * name of the variable
         */
        variablename: string;
        body?: CreateVariableOption;
    }): CancelablePromise<any>;
    /**
     * Delete a user-level variable which is created by current doer
     * @returns any response when deleting a variable
     * @throws ApiError
     */
    deleteUserVariable({ variablename, }: {
        /**
         * name of the variable
         */
        variablename: string;
    }): CancelablePromise<any>;
    /**
     * List the authenticated user's oauth2 applications
     * @returns OAuth2Application OAuth2ApplicationList represents a list of OAuth2 applications.
     * @throws ApiError
     */
    userGetOAuth2Applications({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<OAuth2Application>>;
    /**
     * Creates a new OAuth2 application
     * @returns OAuth2Application OAuth2Application
     * @throws ApiError
     */
    userCreateOAuth2Application({ body, }: {
        body: CreateOAuth2ApplicationOptions;
    }): CancelablePromise<OAuth2Application>;
    /**
     * Get an OAuth2 application
     * @returns OAuth2Application OAuth2Application
     * @throws ApiError
     */
    userGetOAuth2Application({ id, }: {
        /**
         * Application ID to be found
         */
        id: number;
    }): CancelablePromise<OAuth2Application>;
    /**
     * Delete an OAuth2 application
     * @returns void
     * @throws ApiError
     */
    userDeleteOAuth2Application({ id, }: {
        /**
         * token to be deleted
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Update an OAuth2 application, this includes regenerating the client secret
     * @returns OAuth2Application OAuth2Application
     * @throws ApiError
     */
    userUpdateOAuth2Application({ id, body, }: {
        /**
         * application to be updated
         */
        id: number;
        body: CreateOAuth2ApplicationOptions;
    }): CancelablePromise<OAuth2Application>;
    /**
     * Update avatar of the current user
     * @returns void
     * @throws ApiError
     */
    userUpdateAvatar({ body, }: {
        body?: UpdateUserAvatarOption;
    }): CancelablePromise<void>;
    /**
     * Delete avatar of the current user. It will be replaced by a default one
     * @returns void
     * @throws ApiError
     */
    userDeleteAvatar(): CancelablePromise<void>;
    /**
     * Blocks a user from the doer
     * @returns void
     * @throws ApiError
     */
    userBlockUser({ username, }: {
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * List all email addresses of the current user
     * @returns Email EmailList
     * @throws ApiError
     */
    userListEmails(): CancelablePromise<Array<Email>>;
    /**
     * Add an email addresses to the current user's account
     * @returns Email EmailList
     * @throws ApiError
     */
    userAddEmail({ body, }: {
        body?: CreateEmailOption;
    }): CancelablePromise<Array<Email>>;
    /**
     * Delete email addresses from the current user's account
     * @returns void
     * @throws ApiError
     */
    userDeleteEmail({ body, }: {
        body?: DeleteEmailOption;
    }): CancelablePromise<void>;
    /**
     * List the authenticated user's followers
     * @returns User UserList
     * @throws ApiError
     */
    userCurrentListFollowers({ page, limit, }: {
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
     * List the users that the authenticated user is following
     * @returns User UserList
     * @throws ApiError
     */
    userCurrentListFollowing({ page, limit, }: {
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
     * Check whether a user is followed by the authenticated user
     * @returns void
     * @throws ApiError
     */
    userCurrentCheckFollowing({ username, }: {
        /**
         * username of followed user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Follow a user
     * @returns void
     * @throws ApiError
     */
    userCurrentPutFollow({ username, }: {
        /**
         * username of user to follow
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Unfollow a user
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteFollow({ username, }: {
        /**
         * username of user to unfollow
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Get a Token to verify
     * @returns string APIString is a string response
     * @throws ApiError
     */
    getVerificationToken(): CancelablePromise<string>;
    /**
     * Verify a GPG key
     * @returns GPGKey GPGKey
     * @throws ApiError
     */
    userVerifyGpgKey({ body, }: {
        body?: VerifyGPGKeyOption;
    }): CancelablePromise<GPGKey>;
    /**
     * List the authenticated user's GPG keys
     * @returns GPGKey GPGKeyList
     * @throws ApiError
     */
    userCurrentListGpgKeys({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<GPGKey>>;
    /**
     * Add a GPG public key to current user's account
     * @returns GPGKey GPGKey
     * @throws ApiError
     */
    userCurrentPostGpgKey({ form, }: {
        form?: CreateGPGKeyOption;
    }): CancelablePromise<GPGKey>;
    /**
     * Get a GPG key
     * @returns GPGKey GPGKey
     * @throws ApiError
     */
    userCurrentGetGpgKey({ id, }: {
        /**
         * id of key to get
         */
        id: number;
    }): CancelablePromise<GPGKey>;
    /**
     * Remove a GPG public key from current user's account
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteGpgKey({ id, }: {
        /**
         * id of key to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * List the authenticated user's webhooks
     * @returns Hook HookList
     * @throws ApiError
     */
    userListHooks({ page, limit, }: {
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
    userCreateHook({ body, }: {
        body: CreateHookOption;
    }): CancelablePromise<Hook>;
    /**
     * Get a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    userGetHook({ id, }: {
        /**
         * id of the hook to get
         */
        id: number;
    }): CancelablePromise<Hook>;
    /**
     * Delete a hook
     * @returns void
     * @throws ApiError
     */
    userDeleteHook({ id, }: {
        /**
         * id of the hook to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Update a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    userEditHook({ id, body, }: {
        /**
         * id of the hook to update
         */
        id: number;
        body?: EditHookOption;
    }): CancelablePromise<Hook>;
    /**
     * List the authenticated user's public keys
     * @returns PublicKey PublicKeyList
     * @throws ApiError
     */
    userCurrentListKeys({ fingerprint, page, limit, }: {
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
    }): CancelablePromise<Array<PublicKey>>;
    /**
     * Create a public key
     * @returns PublicKey PublicKey
     * @throws ApiError
     */
    userCurrentPostKey({ body, }: {
        body?: CreateKeyOption;
    }): CancelablePromise<PublicKey>;
    /**
     * Get a public key
     * @returns PublicKey PublicKey
     * @throws ApiError
     */
    userCurrentGetKey({ id, }: {
        /**
         * id of key to get
         */
        id: number;
    }): CancelablePromise<PublicKey>;
    /**
     * Delete a public key
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteKey({ id, }: {
        /**
         * id of key to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * List the authenticated user's blocked users
     * @returns BlockedUser BlockedUserList
     * @throws ApiError
     */
    userListBlockedUsers({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<BlockedUser>>;
    /**
     * Get quota information for the authenticated user
     * @returns QuotaInfo QuotaInfo
     * @throws ApiError
     */
    userGetQuota(): CancelablePromise<QuotaInfo>;
    /**
     * List the artifacts affecting the authenticated user's quota
     * @returns QuotaUsedArtifactList QuotaUsedArtifactList
     * @throws ApiError
     */
    userListQuotaArtifacts({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<QuotaUsedArtifactList>;
    /**
     * List the attachments affecting the authenticated user's quota
     * @returns QuotaUsedAttachmentList QuotaUsedAttachmentList
     * @throws ApiError
     */
    userListQuotaAttachments({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<QuotaUsedAttachmentList>;
    /**
     * Check if the authenticated user is over quota for a given subject
     * @returns boolean Returns true if the action is accepted.
     * @throws ApiError
     */
    userCheckQuota({ subject, }: {
        /**
         * subject of the quota
         */
        subject: string;
    }): CancelablePromise<boolean>;
    /**
     * List the packages affecting the authenticated user's quota
     * @returns QuotaUsedPackageList QuotaUsedPackageList
     * @throws ApiError
     */
    userListQuotaPackages({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<QuotaUsedPackageList>;
    /**
     * List the repos that the authenticated user owns
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userCurrentListRepos({ page, limit, orderBy, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
        /**
         * order the repositories
         */
        orderBy?: 'name' | 'id' | 'newest' | 'oldest' | 'recentupdate' | 'leastupdate' | 'reversealphabetically' | 'alphabetically' | 'reversesize' | 'size' | 'reversegitsize' | 'gitsize' | 'reverselfssize' | 'lfssize' | 'moststars' | 'feweststars' | 'mostforks' | 'fewestforks';
    }): CancelablePromise<Array<Repository>>;
    /**
     * Create a repository
     * @returns Repository Repository
     * @throws ApiError
     */
    createCurrentUserRepo({ body, }: {
        body?: CreateRepoOption;
    }): CancelablePromise<Repository>;
    /**
     * Get current user's account settings
     * @returns UserSettings UserSettings
     * @throws ApiError
     */
    getUserSettings(): CancelablePromise<UserSettings>;
    /**
     * Update settings in current user's account
     * @returns UserSettings UserSettings
     * @throws ApiError
     */
    updateUserSettings({ body, }: {
        body?: UserSettingsOptions;
    }): CancelablePromise<UserSettings>;
    /**
     * The repos that the authenticated user has starred
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userCurrentListStarred({ page, limit, }: {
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
     * Whether the authenticated is starring the repo
     * @returns void
     * @throws ApiError
     */
    userCurrentCheckStarring({ owner, repo, }: {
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
     * Star the given repo
     * @returns void
     * @throws ApiError
     */
    userCurrentPutStar({ owner, repo, }: {
        /**
         * owner of the repo to star
         */
        owner: string;
        /**
         * name of the repo to star
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * Unstar the given repo
     * @returns void
     * @throws ApiError
     */
    userCurrentDeleteStar({ owner, repo, }: {
        /**
         * owner of the repo to unstar
         */
        owner: string;
        /**
         * name of the repo to unstar
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * Get list of all existing stopwatches
     * @returns StopWatch StopWatchList
     * @throws ApiError
     */
    userGetStopWatches({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<StopWatch>>;
    /**
     * List repositories watched by the authenticated user
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userCurrentListSubscriptions({ page, limit, }: {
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
     * List all the teams a user belongs to
     * @returns Team TeamList
     * @throws ApiError
     */
    userListTeams({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Team>>;
    /**
     * List the current user's tracked times
     * @returns TrackedTime TrackedTimeList
     * @throws ApiError
     */
    userCurrentTrackedTimes({ page, limit, since, before, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
        /**
         * Only show times updated after the given time. This is a timestamp in RFC 3339 format
         */
        since?: string;
        /**
         * Only show times updated before the given time. This is a timestamp in RFC 3339 format
         */
        before?: string;
    }): CancelablePromise<Array<TrackedTime>>;
    /**
     * Unblocks a user from the doer
     * @returns void
     * @throws ApiError
     */
    userUnblockUser({ username, }: {
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Search for users
     * @returns any SearchResults of a successful search
     * @throws ApiError
     */
    userSearch({ q, uid, sort, page, limit, }: {
        /**
         * keyword
         */
        q?: string;
        /**
         * ID of the user to search for
         */
        uid?: number;
        /**
         * sort order of results
         */
        sort?: 'oldest' | 'newest' | 'alphabetically' | 'reversealphabetically' | 'recentupdate' | 'leastupdate';
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<{
        data?: Array<User>;
        ok?: boolean;
    }>;
    /**
     * Get a user
     * @returns User User
     * @throws ApiError
     */
    userGet({ username, }: {
        /**
         * username of user to get
         */
        username: string;
    }): CancelablePromise<User>;
    /**
     * List a user's activity feeds
     * @returns Activity ActivityFeedsList
     * @throws ApiError
     */
    userListActivityFeeds({ username, onlyPerformedBy, date, page, limit, }: {
        /**
         * username of user
         */
        username: string;
        /**
         * if true, only show actions performed by the requested user
         */
        onlyPerformedBy?: boolean;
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
     * List the given user's followers
     * @returns User UserList
     * @throws ApiError
     */
    userListFollowers({ username, page, limit, }: {
        /**
         * username of user
         */
        username: string;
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
     * List the users that the given user is following
     * @returns User UserList
     * @throws ApiError
     */
    userListFollowing({ username, page, limit, }: {
        /**
         * username of user
         */
        username: string;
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
     * Check if one user is following another user
     * @returns void
     * @throws ApiError
     */
    userCheckFollowing({ username, target, }: {
        /**
         * username of following user
         */
        username: string;
        /**
         * username of followed user
         */
        target: string;
    }): CancelablePromise<void>;
    /**
     * List the given user's GPG keys
     * @returns GPGKey GPGKeyList
     * @throws ApiError
     */
    userListGpgKeys({ username, page, limit, }: {
        /**
         * username of user
         */
        username: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<GPGKey>>;
    /**
     * Get a user's heatmap
     * @returns UserHeatmapData UserHeatmapData
     * @throws ApiError
     */
    userGetHeatmapData({ username, }: {
        /**
         * username of user to get
         */
        username: string;
    }): CancelablePromise<Array<UserHeatmapData>>;
    /**
     * List the given user's public keys
     * @returns PublicKey PublicKeyList
     * @throws ApiError
     */
    userListKeys({ username, fingerprint, page, limit, }: {
        /**
         * username of user
         */
        username: string;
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
    }): CancelablePromise<Array<PublicKey>>;
    /**
     * List the repos owned by the given user
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userListRepos({ username, page, limit, }: {
        /**
         * username of user
         */
        username: string;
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
     * The repos that the given user has starred
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userListStarred({ username, page, limit, }: {
        /**
         * username of user
         */
        username: string;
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
     * List the repositories watched by a user
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    userListSubscriptions({ username, page, limit, }: {
        /**
         * username of the user
         */
        username: string;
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
     * List the specified user's access tokens
     * @returns AccessToken AccessTokenList represents a list of API access token.
     * @throws ApiError
     */
    userGetTokens({ username, page, limit, }: {
        /**
         * username of user
         */
        username: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<AccessToken>>;
    /**
     * Generate an access token for the specified user
     * @returns AccessToken AccessToken represents an API access token.
     * @throws ApiError
     */
    userCreateToken({ username, body, }: {
        /**
         * username of user
         */
        username: string;
        body?: CreateAccessTokenOption;
    }): CancelablePromise<AccessToken>;
    /**
     * Delete an access token from the specified user's account
     * @returns void
     * @throws ApiError
     */
    userDeleteAccessToken({ username, token, }: {
        /**
         * username of user
         */
        username: string;
        /**
         * token to be deleted, identified by ID and if not available by name
         */
        token: string;
    }): CancelablePromise<void>;
}
