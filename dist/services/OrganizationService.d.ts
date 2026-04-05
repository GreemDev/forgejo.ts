import type { ActionRunJob } from '../models/ActionRunJob';
import type { ActionVariable } from '../models/ActionVariable';
import type { Activity } from '../models/Activity';
import type { BlockedUser } from '../models/BlockedUser';
import type { CreateHookOption } from '../models/CreateHookOption';
import type { CreateLabelOption } from '../models/CreateLabelOption';
import type { CreateOrgOption } from '../models/CreateOrgOption';
import type { CreateOrUpdateSecretOption } from '../models/CreateOrUpdateSecretOption';
import type { CreateRepoOption } from '../models/CreateRepoOption';
import type { CreateTeamOption } from '../models/CreateTeamOption';
import type { CreateVariableOption } from '../models/CreateVariableOption';
import type { EditHookOption } from '../models/EditHookOption';
import type { EditLabelOption } from '../models/EditLabelOption';
import type { EditOrgOption } from '../models/EditOrgOption';
import type { EditTeamOption } from '../models/EditTeamOption';
import type { Hook } from '../models/Hook';
import type { Label } from '../models/Label';
import type { Organization } from '../models/Organization';
import type { OrganizationPermissions } from '../models/OrganizationPermissions';
import type { QuotaInfo } from '../models/QuotaInfo';
import type { QuotaUsedArtifactList } from '../models/QuotaUsedArtifactList';
import type { QuotaUsedAttachmentList } from '../models/QuotaUsedAttachmentList';
import type { QuotaUsedPackageList } from '../models/QuotaUsedPackageList';
import type { RegistrationToken } from '../models/RegistrationToken';
import type { RenameOrgOption } from '../models/RenameOrgOption';
import type { Repository } from '../models/Repository';
import type { Secret } from '../models/Secret';
import type { Team } from '../models/Team';
import type { UpdateUserAvatarOption } from '../models/UpdateUserAvatarOption';
import type { UpdateVariableOption } from '../models/UpdateVariableOption';
import type { User } from '../models/User';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class OrganizationService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * @deprecated
     * Create a repository in an organization
     * @returns Repository Repository
     * @throws ApiError
     */
    createOrgRepoDeprecated({ org, body, }: {
        /**
         * name of organization
         */
        org: string;
        body?: CreateRepoOption;
    }): CancelablePromise<Repository>;
    /**
     * List all organizations
     * @returns Organization OrganizationList
     * @throws ApiError
     */
    orgGetAll({ page, limit, }: {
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
     * Create an organization
     * @returns Organization Organization
     * @throws ApiError
     */
    orgCreate({ organization, }: {
        organization: CreateOrgOption;
    }): CancelablePromise<Organization>;
    /**
     * Get an organization
     * @returns Organization Organization
     * @throws ApiError
     */
    orgGet({ org, }: {
        /**
         * name of the organization to get
         */
        org: string;
    }): CancelablePromise<Organization>;
    /**
     * Delete an organization
     * @returns void
     * @throws ApiError
     */
    orgDelete({ org, }: {
        /**
         * organization that is to be deleted
         */
        org: string;
    }): CancelablePromise<void>;
    /**
     * Edit an organization
     * @returns Organization Organization
     * @throws ApiError
     */
    orgEdit({ org, body, }: {
        /**
         * name of the organization to edit
         */
        org: string;
        body: EditOrgOption;
    }): CancelablePromise<Organization>;
    /**
     * Search for organization's action jobs according filter conditions
     * @returns ActionRunJob RunJobList is a list of action run jobs
     * @throws ApiError
     */
    orgSearchRunJobs({ org, labels, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * a comma separated list of run job labels to search for
         */
        labels?: string;
    }): CancelablePromise<Array<ActionRunJob>>;
    /**
     * Get an organization's actions runner registration token
     * @returns RegistrationToken RegistrationToken is a string used to register a runner with a server
     * @throws ApiError
     */
    orgGetRunnerRegistrationToken({ org, }: {
        /**
         * name of the organization
         */
        org: string;
    }): CancelablePromise<RegistrationToken>;
    /**
     * List actions secrets of an organization
     * @returns Secret SecretList
     * @throws ApiError
     */
    orgListActionsSecrets({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Create or Update a secret value in an organization
     * @returns any response when creating a secret
     * @throws ApiError
     */
    updateOrgSecret({ org, secretname, body, }: {
        /**
         * name of organization
         */
        org: string;
        /**
         * name of the secret
         */
        secretname: string;
        body?: CreateOrUpdateSecretOption;
    }): CancelablePromise<any>;
    /**
     * Delete a secret in an organization
     * @returns void
     * @throws ApiError
     */
    deleteOrgSecret({ org, secretname, }: {
        /**
         * name of organization
         */
        org: string;
        /**
         * name of the secret
         */
        secretname: string;
    }): CancelablePromise<void>;
    /**
     * List variables of an organization
     * @returns ActionVariable VariableList
     * @throws ApiError
     */
    getOrgVariablesList({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Get organization's variable by name
     * @returns ActionVariable ActionVariable
     * @throws ApiError
     */
    getOrgVariable({ org, variablename, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * name of the variable
         */
        variablename: string;
    }): CancelablePromise<ActionVariable>;
    /**
     * Update variable in organization
     * @returns any response when updating an org-level variable
     * @throws ApiError
     */
    updateOrgVariable({ org, variablename, body, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * name of the variable
         */
        variablename: string;
        body?: UpdateVariableOption;
    }): CancelablePromise<any>;
    /**
     * Create a new variable in organization
     * @returns any response when creating an org-level variable
     * @throws ApiError
     */
    createOrgVariable({ org, variablename, body, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * name of the variable
         */
        variablename: string;
        body?: CreateVariableOption;
    }): CancelablePromise<any>;
    /**
     * Delete organization's variable by name
     * @returns void
     * @throws ApiError
     */
    deleteOrgVariable({ org, variablename, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * name of the variable
         */
        variablename: string;
    }): CancelablePromise<void>;
    /**
     * List an organization's activity feeds
     * @returns Activity ActivityFeedsList
     * @throws ApiError
     */
    orgListActivityFeeds({ org, date, page, limit, }: {
        /**
         * name of the org
         */
        org: string;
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
     * Update an organization's avatar
     * @returns void
     * @throws ApiError
     */
    orgUpdateAvatar({ org, body, }: {
        /**
         * name of the organization
         */
        org: string;
        body?: UpdateUserAvatarOption;
    }): CancelablePromise<void>;
    /**
     * Delete an organization's avatar. It will be replaced by a default one
     * @returns void
     * @throws ApiError
     */
    orgDeleteAvatar({ org, }: {
        /**
         * name of the organization
         */
        org: string;
    }): CancelablePromise<void>;
    /**
     * Blocks a user from the organization
     * @returns void
     * @throws ApiError
     */
    orgBlockUser({ org, username, }: {
        /**
         * name of the org
         */
        org: string;
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * List an organization's webhooks
     * @returns Hook HookList
     * @throws ApiError
     */
    orgListHooks({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
    orgCreateHook({ org, body, }: {
        /**
         * name of the organization
         */
        org: string;
        body: CreateHookOption;
    }): CancelablePromise<Hook>;
    /**
     * Get a hook
     * @returns Hook Hook
     * @throws ApiError
     */
    orgGetHook({ org, id, }: {
        /**
         * name of the organization
         */
        org: string;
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
    orgDeleteHook({ org, id, }: {
        /**
         * name of the organization
         */
        org: string;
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
    orgEditHook({ org, id, body, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * id of the hook to update
         */
        id: number;
        body?: EditHookOption;
    }): CancelablePromise<Hook>;
    /**
     * List an organization's labels
     * @returns Label LabelList
     * @throws ApiError
     */
    orgListLabels({ org, sort, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Create a label for an organization
     * @returns Label Label
     * @throws ApiError
     */
    orgCreateLabel({ org, body, }: {
        /**
         * name of the organization
         */
        org: string;
        body?: CreateLabelOption;
    }): CancelablePromise<Label>;
    /**
     * Get a single label
     * @returns Label Label
     * @throws ApiError
     */
    orgGetLabel({ org, id, }: {
        /**
         * name of the organization
         */
        org: string;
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
    orgDeleteLabel({ org, id, }: {
        /**
         * name of the organization
         */
        org: string;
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
    orgEditLabel({ org, id, body, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * id of the label to edit
         */
        id: number;
        body?: EditLabelOption;
    }): CancelablePromise<Label>;
    /**
     * List the organization's blocked users
     * @returns BlockedUser BlockedUserList
     * @throws ApiError
     */
    orgListBlockedUsers({ org, page, limit, }: {
        /**
         * name of the org
         */
        org: string;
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
     * List an organization's members
     * @returns User UserList
     * @throws ApiError
     */
    orgListMembers({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Check if a user is a member of an organization
     * @returns void
     * @throws ApiError
     */
    orgIsMember({ org, username, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Remove a member from an organization
     * @returns void
     * @throws ApiError
     */
    orgDeleteMember({ org, username, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * List an organization's public members
     * @returns User UserList
     * @throws ApiError
     */
    orgListPublicMembers({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Check if a user is a public member of an organization
     * @returns void
     * @throws ApiError
     */
    orgIsPublicMember({ org, username, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Publicize a user's membership
     * @returns void
     * @throws ApiError
     */
    orgPublicizeMember({ org, username, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Conceal a user's membership
     * @returns void
     * @throws ApiError
     */
    orgConcealMember({ org, username, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Get quota information for an organization
     * @returns QuotaInfo QuotaInfo
     * @throws ApiError
     */
    orgGetQuota({ org, }: {
        /**
         * name of the organization
         */
        org: string;
    }): CancelablePromise<QuotaInfo>;
    /**
     * List the artifacts affecting the organization's quota
     * @returns QuotaUsedArtifactList QuotaUsedArtifactList
     * @throws ApiError
     */
    orgListQuotaArtifacts({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * List the attachments affecting the organization's quota
     * @returns QuotaUsedAttachmentList QuotaUsedAttachmentList
     * @throws ApiError
     */
    orgListQuotaAttachments({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Check if the organization is over quota for a given subject
     * @returns boolean Returns true if the action is accepted.
     * @throws ApiError
     */
    orgCheckQuota({ org, subject, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * subject of the quota
         */
        subject: string;
    }): CancelablePromise<boolean>;
    /**
     * List the packages affecting the organization's quota
     * @returns QuotaUsedPackageList QuotaUsedPackageList
     * @throws ApiError
     */
    orgListQuotaPackages({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Rename an organization
     * @returns void
     * @throws ApiError
     */
    renameOrg({ org, body, }: {
        /**
         * existing org name
         */
        org: string;
        body: RenameOrgOption;
    }): CancelablePromise<void>;
    /**
     * List an organization's repos
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    orgListRepos({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Create a repository in an organization
     * @returns Repository Repository
     * @throws ApiError
     */
    createOrgRepo({ org, body, }: {
        /**
         * name of organization
         */
        org: string;
        body?: CreateRepoOption;
    }): CancelablePromise<Repository>;
    /**
     * List an organization's teams
     * @returns Team TeamList
     * @throws ApiError
     */
    orgListTeams({ org, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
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
     * Create a team
     * @returns Team Team
     * @throws ApiError
     */
    orgCreateTeam({ org, body, }: {
        /**
         * name of the organization
         */
        org: string;
        body?: CreateTeamOption;
    }): CancelablePromise<Team>;
    /**
     * Search for teams within an organization
     * @returns any SearchResults of a successful search
     * @throws ApiError
     */
    teamSearch({ org, q, includeDesc, page, limit, }: {
        /**
         * name of the organization
         */
        org: string;
        /**
         * keywords to search
         */
        q?: string;
        /**
         * include search within team description (defaults to true)
         */
        includeDesc?: boolean;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<{
        data?: Array<Team>;
        ok?: boolean;
    }>;
    /**
     * Unblock a user from the organization
     * @returns void
     * @throws ApiError
     */
    orgUnblockUser({ org, username, }: {
        /**
         * name of the org
         */
        org: string;
        /**
         * username of the user
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Get a team
     * @returns Team Team
     * @throws ApiError
     */
    orgGetTeam({ id, }: {
        /**
         * id of the team to get
         */
        id: number;
    }): CancelablePromise<Team>;
    /**
     * Delete a team
     * @returns void
     * @throws ApiError
     */
    orgDeleteTeam({ id, }: {
        /**
         * id of the team to delete
         */
        id: number;
    }): CancelablePromise<void>;
    /**
     * Edit a team
     * @returns Team Team
     * @throws ApiError
     */
    orgEditTeam({ id, body, }: {
        /**
         * id of the team to edit
         */
        id: number;
        body?: EditTeamOption;
    }): CancelablePromise<Team>;
    /**
     * List a team's activity feeds
     * @returns Activity ActivityFeedsList
     * @throws ApiError
     */
    orgListTeamActivityFeeds({ id, date, page, limit, }: {
        /**
         * id of the team
         */
        id: number;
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
     * List a team's members
     * @returns User UserList
     * @throws ApiError
     */
    orgListTeamMembers({ id, page, limit, }: {
        /**
         * id of the team
         */
        id: number;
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
     * List a particular member of team
     * @returns User User
     * @throws ApiError
     */
    orgListTeamMember({ id, username, }: {
        /**
         * id of the team
         */
        id: number;
        /**
         * username of the member to list
         */
        username: string;
    }): CancelablePromise<User>;
    /**
     * Add a team member
     * @returns void
     * @throws ApiError
     */
    orgAddTeamMember({ id, username, }: {
        /**
         * id of the team
         */
        id: number;
        /**
         * username of the user to add
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * Remove a team member
     * @returns void
     * @throws ApiError
     */
    orgRemoveTeamMember({ id, username, }: {
        /**
         * id of the team
         */
        id: number;
        /**
         * username of the user to remove
         */
        username: string;
    }): CancelablePromise<void>;
    /**
     * List a team's repos
     * @returns Repository RepositoryList
     * @throws ApiError
     */
    orgListTeamRepos({ id, page, limit, }: {
        /**
         * id of the team
         */
        id: number;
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
     * List a particular repo of team
     * @returns Repository Repository
     * @throws ApiError
     */
    orgListTeamRepo({ id, org, repo, }: {
        /**
         * id of the team
         */
        id: number;
        /**
         * organization that owns the repo to list
         */
        org: string;
        /**
         * name of the repo to list
         */
        repo: string;
    }): CancelablePromise<Repository>;
    /**
     * Add a repository to a team
     * @returns void
     * @throws ApiError
     */
    orgAddTeamRepository({ id, org, repo, }: {
        /**
         * id of the team
         */
        id: number;
        /**
         * organization that owns the repo to add
         */
        org: string;
        /**
         * name of the repo to add
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * Remove a repository from a team
     * This does not delete the repository, it only removes the repository from the team.
     * @returns void
     * @throws ApiError
     */
    orgRemoveTeamRepository({ id, org, repo, }: {
        /**
         * id of the team
         */
        id: number;
        /**
         * organization that owns the repo to remove
         */
        org: string;
        /**
         * name of the repo to remove
         */
        repo: string;
    }): CancelablePromise<void>;
    /**
     * List the current user's organizations
     * @returns Organization OrganizationList
     * @throws ApiError
     */
    orgListCurrentUserOrgs({ page, limit, }: {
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
     * List a user's organizations
     * @returns Organization OrganizationList
     * @throws ApiError
     */
    orgListUserOrgs({ username, page, limit, }: {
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
    }): CancelablePromise<Array<Organization>>;
    /**
     * Get user permissions in organization
     * @returns OrganizationPermissions OrganizationPermissions
     * @throws ApiError
     */
    orgGetUserPermissions({ username, org, }: {
        /**
         * username of user
         */
        username: string;
        /**
         * name of the organization
         */
        org: string;
    }): CancelablePromise<OrganizationPermissions>;
}
