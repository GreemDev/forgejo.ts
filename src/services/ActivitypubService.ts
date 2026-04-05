/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ActivityPub } from '../models/ActivityPub';
import type { ForgeLike } from '../models/ForgeLike';
import type { ForgeOutbox } from '../models/ForgeOutbox';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ActivitypubService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Returns the instance's Actor
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    public activitypubInstanceActor(): CancelablePromise<ActivityPub> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/activitypub/actor',
        });
    }
    /**
     * Send to the inbox
     * @returns void
     * @throws ApiError
     */
    public activitypubInstanceActorInbox(): CancelablePromise<void> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/activitypub/actor/inbox',
        });
    }
    /**
     * Display the outbox (always empty)
     * @returns ForgeOutbox Outbox
     * @throws ApiError
     */
    public activitypubInstanceActorOutbox(): CancelablePromise<ForgeOutbox> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/activitypub/actor/outbox',
        });
    }
    /**
     * Returns the Repository actor for a repo
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    public activitypubRepository({
        repositoryId,
    }: {
        /**
         * repository ID of the repo
         */
        repositoryId: number,
    }): CancelablePromise<ActivityPub> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/activitypub/repository-id/{repository-id}',
            path: {
                'repository-id': repositoryId,
            },
        });
    }
    /**
     * Send to the inbox
     * @returns void
     * @throws ApiError
     */
    public activitypubRepositoryInbox({
        repositoryId,
        body,
    }: {
        /**
         * repository ID of the repo
         */
        repositoryId: number,
        body?: ForgeLike,
    }): CancelablePromise<void> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/activitypub/repository-id/{repository-id}/inbox',
            path: {
                'repository-id': repositoryId,
            },
            body: body,
        });
    }
    /**
     * Display the outbox
     * @returns ForgeOutbox Outbox
     * @throws ApiError
     */
    public activitypubRepositoryOutbox({
        repositoryId,
    }: {
        /**
         * repository ID of the repo
         */
        repositoryId: number,
    }): CancelablePromise<ForgeOutbox> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/activitypub/repository-id/{repository-id}/outbox',
            path: {
                'repository-id': repositoryId,
            },
        });
    }
    /**
     * Returns the Person actor for a user
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    public activitypubPerson({
        userId,
    }: {
        /**
         * user ID of the user
         */
        userId: number,
    }): CancelablePromise<ActivityPub> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/activitypub/user-id/{user-id}',
            path: {
                'user-id': userId,
            },
        });
    }
    /**
     * Get a specific activity object of the user
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    public activitypubPersonActivityNote({
        userId,
        activityId,
    }: {
        /**
         * user ID of the user
         */
        userId: number,
        /**
         * activity ID of the sought activity
         */
        activityId: number,
    }): CancelablePromise<ActivityPub> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/activitypub/user-id/{user-id}/activities/{activity-id}',
            path: {
                'user-id': userId,
                'activity-id': activityId,
            },
        });
    }
    /**
     * Get a specific activity of the user
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    public activitypubPersonActivity({
        userId,
        activityId,
    }: {
        /**
         * user ID of the user
         */
        userId: number,
        /**
         * activity ID of the sought activity
         */
        activityId: number,
    }): CancelablePromise<ActivityPub> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/activitypub/user-id/{user-id}/activities/{activity-id}/activity',
            path: {
                'user-id': userId,
                'activity-id': activityId,
            },
        });
    }
    /**
     * Send to the inbox
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    public activitypubPersonInbox({
        userId,
    }: {
        /**
         * user ID of the user
         */
        userId: number,
    }): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/activitypub/user-id/{user-id}/inbox',
            path: {
                'user-id': userId,
            },
        });
    }
    /**
     * List the user's recorded activity
     * @returns ForgeOutbox Outbox
     * @throws ApiError
     */
    public activitypubPersonFeed({
        userId,
    }: {
        /**
         * user ID of the user
         */
        userId: number,
    }): CancelablePromise<ForgeOutbox> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/activitypub/user-id/{user-id}/outbox',
            path: {
                'user-id': userId,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
            },
        });
    }
}
