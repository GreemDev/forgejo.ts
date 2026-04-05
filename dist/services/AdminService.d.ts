import type { ActionRunJob } from '../models/ActionRunJob';
import type { CreateHookOption } from '../models/CreateHookOption';
import type { CreateKeyOption } from '../models/CreateKeyOption';
import type { CreateOrgOption } from '../models/CreateOrgOption';
import type { CreateQuotaGroupOptions } from '../models/CreateQuotaGroupOptions';
import type { CreateQuotaRuleOptions } from '../models/CreateQuotaRuleOptions';
import type { CreateRepoOption } from '../models/CreateRepoOption';
import type { CreateUserOption } from '../models/CreateUserOption';
import type { Cron } from '../models/Cron';
import type { DeleteEmailOption } from '../models/DeleteEmailOption';
import type { EditHookOption } from '../models/EditHookOption';
import type { EditQuotaRuleOptions } from '../models/EditQuotaRuleOptions';
import type { EditUserOption } from '../models/EditUserOption';
import type { Email } from '../models/Email';
import type { Hook } from '../models/Hook';
import type { Organization } from '../models/Organization';
import type { PublicKey } from '../models/PublicKey';
import type { QuotaGroup } from '../models/QuotaGroup';
import type { QuotaGroupList } from '../models/QuotaGroupList';
import type { QuotaInfo } from '../models/QuotaInfo';
import type { QuotaRuleInfo } from '../models/QuotaRuleInfo';
import type { RegistrationToken } from '../models/RegistrationToken';
import type { RenameUserOption } from '../models/RenameUserOption';
import type { Repository } from '../models/Repository';
import type { SetUserQuotaGroupsOptions } from '../models/SetUserQuotaGroupsOptions';
import type { User } from '../models/User';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class AdminService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * List cron tasks
     * @returns Cron CronList
     * @throws ApiError
     */
    adminCronList({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Cron>>;
    /**
     * Run cron task
     * @returns void
     * @throws ApiError
     */
    adminCronRun({ task, }: {
        /**
         * task to run
         */
        task: string;
    }): CancelablePromise<void>;
    /**
     * List all users' email addresses
     * @returns Email EmailList
     * @throws ApiError
     */
    adminGetAllEmails({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Email>>;
    /**
     * Search users' email addresses
     * @returns Email EmailList
     * @throws ApiError
     */
    adminSearchEmails({ q, page, limit, }: {
        /**
         * keyword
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
    }): CancelablePromise<Array<Email>>;
    /**
     * List global (system) webhooks
     * @returns Hook HookList
     * @throws ApiError
     */
    adminListHooks({ page, limit, }: {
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
    adminCreateHook({ body, }: {
        body: CreateHookOption;
    }): CancelablePromise<Hook>;
    /**
     * Get a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    adminGetHook({ id, }: {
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
    adminDeleteHook({ id, }: {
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
    adminEditHook({ id, body, }: {
        /**
         * id of the hook to update
         */
        id: number;
        body?: EditHookOption;
    }): CancelablePromise<Hook>;
    /**
     * List all organizations
     * @returns Organization OrganizationList
     * @throws ApiError
     */
    adminGetAllOrgs({ page, limit, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<Organization>>;
    /**
     * List the available quota groups
     * @returns QuotaGroupList QuotaGroupList
     * @throws ApiError
     */
    adminListQuotaGroups(): CancelablePromise<QuotaGroupList>;
    /**
     * Create a new quota group
     * @returns QuotaGroup QuotaGroup
     * @throws ApiError
     */
    adminCreateQuotaGroup({ group, }: {
        /**
         * Definition of the quota group
         */
        group: CreateQuotaGroupOptions;
    }): CancelablePromise<QuotaGroup>;
    /**
     * Get information about the quota group
     * @returns QuotaGroup QuotaGroup
     * @throws ApiError
     */
    adminGetQuotaGroup({ quotagroup, }: {
        /**
         * quota group to query
         */
        quotagroup: string;
    }): CancelablePromise<QuotaGroup>;
    /**
     * Delete a quota group
     * @returns void
     * @throws ApiError
     */
    adminDeleteQuotaGroup({ quotagroup, }: {
        /**
         * quota group to delete
         */
        quotagroup: string;
    }): CancelablePromise<void>;
    /**
     * Adds a rule to a quota group
     * @returns void
     * @throws ApiError
     */
    adminAddRuleToQuotaGroup({ quotagroup, quotarule, }: {
        /**
         * quota group to add a rule to
         */
        quotagroup: string;
        /**
         * the name of the quota rule to add to the group
         */
        quotarule: string;
    }): CancelablePromise<void>;
    /**
     * Removes a rule from a quota group
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    adminRemoveRuleFromQuotaGroup({ quotagroup, quotarule, }: {
        /**
         * quota group to remove a rule from
         */
        quotagroup: string;
        /**
         * the name of the quota rule to remove from the group
         */
        quotarule: string;
    }): CancelablePromise<any>;
    /**
     * List users in a quota group
     * @returns User UserList
     * @throws ApiError
     */
    adminListUsersInQuotaGroup({ quotagroup, }: {
        /**
         * quota group to list members of
         */
        quotagroup: string;
    }): CancelablePromise<Array<User>>;
    /**
     * Add a user to a quota group
     * @returns void
     * @throws ApiError
     */
    adminAddUserToQuotaGroup({ quotagroup, username, }: {
        /**
         * quota group to add the user to
         */
        quotagroup: string;
        /**
         * username of the user to add to the quota group
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Remove a user from a quota group
     * @returns void
     * @throws ApiError
     */
    adminRemoveUserFromQuotaGroup({ quotagroup, username, }: {
        /**
         * quota group to remove a user from
         */
        quotagroup: string;
        /**
         * username of the user to remove from the quota group
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * List the available quota rules
     * @returns QuotaRuleInfo QuotaRuleInfoList
     * @throws ApiError
     */
    adminListQuotaRules(): CancelablePromise<Array<QuotaRuleInfo>>;
    /**
     * Create a new quota rule
     * @returns QuotaRuleInfo QuotaRuleInfo
     * @throws ApiError
     */
    adminCreateQuotaRule({ rule, }: {
        /**
         * Definition of the quota rule
         */
        rule: CreateQuotaRuleOptions;
    }): CancelablePromise<QuotaRuleInfo>;
    /**
     * Get information about a quota rule
     * @returns QuotaRuleInfo QuotaRuleInfo
     * @throws ApiError
     */
    adminGetQuotaRule({ quotarule, }: {
        /**
         * quota rule to query
         */
        quotarule: string;
    }): CancelablePromise<QuotaRuleInfo>;
    /**
     * Deletes a quota rule
     * @returns void
     * @throws ApiError
     */
    adminDeleteQuotaRule({ quotarule, }: {
        /**
         * quota rule to delete
         */
        quotarule: string;
    }): CancelablePromise<void>;
    /**
     * Change an existing quota rule
     * @returns QuotaRuleInfo QuotaRuleInfo
     * @throws ApiError
     */
    adminEditQuotaRule({ quotarule, rule, }: {
        /**
         * Quota rule to change
         */
        quotarule: string;
        rule: EditQuotaRuleOptions;
    }): CancelablePromise<QuotaRuleInfo>;
    /**
     * Search action jobs according filter conditions
     * @returns ActionRunJob RunJobList is a list of action run jobs
     * @throws ApiError
     */
    adminSearchRunJobs({ labels, }: {
        /**
         * a comma separated list of run job labels to search for
         */
        labels?: string;
    }): CancelablePromise<Array<ActionRunJob>>;
    /**
     * Get an global actions runner registration token
     * @returns RegistrationToken RegistrationToken is a string used to register a runner with a server
     * @throws ApiError
     */
    adminGetRunnerRegistrationToken(): CancelablePromise<RegistrationToken>;
    /**
     * List unadopted repositories
     * @returns string StringSlice
     * @throws ApiError
     */
    adminUnadoptedList({ page, limit, pattern, }: {
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
        /**
         * pattern of repositories to search for
         */
        pattern?: string;
    }): CancelablePromise<Array<string>>;
    /**
     * Adopt unadopted files as a repository
     * @returns void
     * @throws ApiError
     */
    adminAdoptRepository({ owner, repo, }: {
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
     * Delete unadopted files
     * @returns void
     * @throws ApiError
     */
    adminDeleteUnadoptedRepository({ owner, repo, }: {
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
     * Search users according filter conditions
     * @returns User UserList
     * @throws ApiError
     */
    adminSearchUsers({ sourceId, loginName, sort, page, limit, }: {
        /**
         * ID of the user's login source to search for
         */
        sourceId?: number;
        /**
         * user's login name to search for
         */
        loginName?: string;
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
    }): CancelablePromise<Array<User>>;
    /**
     * Create a user account
     * @returns User User
     * @throws ApiError
     */
    adminCreateUser({ body, }: {
        body?: CreateUserOption;
    }): CancelablePromise<User>;
    /**
     * Delete user account
     * @returns void
     * @throws ApiError
     */
    adminDeleteUser({ username, purge, }: {
        /**
         * username of user to delete
         */
        username: string;
        /**
         * purge the user from the system completely
         */
        purge?: boolean;
    }): CancelablePromise<void>;
    /**
     * Edit an existing user
     * @returns User User
     * @throws ApiError
     */
    adminEditUser({ username, body, }: {
        /**
         * username of user to edit
         */
        username: string;
        body?: EditUserOption;
    }): CancelablePromise<User>;
    /**
     * List all email addresses for a user
     * @returns Email EmailList
     * @throws ApiError
     */
    adminListUserEmails({ username, }: {
        /**
         * username of user to get email addresses of
         */
        username: string;
    }): CancelablePromise<Array<Email>>;
    /**
     * Delete email addresses from a user's account
     * @returns void
     * @throws ApiError
     */
    adminDeleteUserEmails({ username, body, }: {
        /**
         * username of user to delete email addresses from
         */
        username: string;
        body?: DeleteEmailOption;
    }): CancelablePromise<void>;
    /**
     * Add an SSH public key to user's account
     * @returns PublicKey PublicKey
     * @throws ApiError
     */
    adminCreatePublicKey({ username, key, }: {
        /**
         * username of the user
         */
        username: string;
        key?: CreateKeyOption;
    }): CancelablePromise<PublicKey>;
    /**
     * Remove a public key from user's account
     * @returns void
     * @throws ApiError
     */
    adminDeleteUserPublicKey({ username, id, }: {
        /**
         * username of user
         */
        username: string;
        /**
         * id of the key to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Create an organization
     * @returns Organization Organization
     * @throws ApiError
     */
    adminCreateOrg({ username, organization, }: {
        /**
         * username of the user that will own the created organization
         */
        username: string;
        organization: CreateOrgOption;
    }): CancelablePromise<Organization>;
    /**
     * Get the user's quota info
     * @returns QuotaInfo QuotaInfo
     * @throws ApiError
     */
    adminGetUserQuota({ username, }: {
        /**
         * username of user to query
         */
        username: string;
    }): CancelablePromise<QuotaInfo>;
    /**
     * Set the user's quota groups to a given list.
     * @returns void
     * @throws ApiError
     */
    adminSetUserQuotaGroups({ username, groups, }: {
        /**
         * username of the user to modify the quota groups from
         */
        username: string;
        /**
         * list of groups that the user should be a member of
         */
        groups: SetUserQuotaGroupsOptions;
    }): CancelablePromise<void>;
    /**
     * Rename a user
     * @returns void
     * @throws ApiError
     */
    adminRenameUser({ username, body, }: {
        /**
         * existing username of user
         */
        username: string;
        body: RenameUserOption;
    }): CancelablePromise<void>;
    /**
     * Create a repository on behalf of a user
     * @returns Repository Repository
     * @throws ApiError
     */
    adminCreateRepo({ username, repository, }: {
        /**
         * username of the user. This user will own the created repository
         */
        username: string;
        repository: CreateRepoOption;
    }): CancelablePromise<Repository>;
}
