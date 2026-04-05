import type { ActivityPub } from '../models/ActivityPub';
import type { ForgeLike } from '../models/ForgeLike';
import type { ForgeOutbox } from '../models/ForgeOutbox';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class ActivitypubService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * Returns the instance's Actor
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    activitypubInstanceActor(): CancelablePromise<ActivityPub>;
    /**
     * Send to the inbox
     * @returns void
     * @throws ApiError
     */
    activitypubInstanceActorInbox(): CancelablePromise<void>;
    /**
     * Display the outbox (always empty)
     * @returns ForgeOutbox Outbox
     * @throws ApiError
     */
    activitypubInstanceActorOutbox(): CancelablePromise<ForgeOutbox>;
    /**
     * Returns the Repository actor for a repo
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    activitypubRepository({ repositoryId, }: {
        /**
         * repository ID of the repo
         */
        repositoryId: number;
    }): CancelablePromise<ActivityPub>;
    /**
     * Send to the inbox
     * @returns void
     * @throws ApiError
     */
    activitypubRepositoryInbox({ repositoryId, body, }: {
        /**
         * repository ID of the repo
         */
        repositoryId: number;
        body?: ForgeLike;
    }): CancelablePromise<void>;
    /**
     * Display the outbox
     * @returns ForgeOutbox Outbox
     * @throws ApiError
     */
    activitypubRepositoryOutbox({ repositoryId, }: {
        /**
         * repository ID of the repo
         */
        repositoryId: number;
    }): CancelablePromise<ForgeOutbox>;
    /**
     * Returns the Person actor for a user
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    activitypubPerson({ userId, }: {
        /**
         * user ID of the user
         */
        userId: number;
    }): CancelablePromise<ActivityPub>;
    /**
     * Get a specific activity object of the user
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    activitypubPersonActivityNote({ userId, activityId, }: {
        /**
         * user ID of the user
         */
        userId: number;
        /**
         * activity ID of the sought activity
         */
        activityId: number;
    }): CancelablePromise<ActivityPub>;
    /**
     * Get a specific activity of the user
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    activitypubPersonActivity({ userId, activityId, }: {
        /**
         * user ID of the user
         */
        userId: number;
        /**
         * activity ID of the sought activity
         */
        activityId: number;
    }): CancelablePromise<ActivityPub>;
    /**
     * Send to the inbox
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    activitypubPersonInbox({ userId, }: {
        /**
         * user ID of the user
         */
        userId: number;
    }): CancelablePromise<any>;
    /**
     * List the user's recorded activity
     * @returns ForgeOutbox Outbox
     * @throws ApiError
     */
    activitypubPersonFeed({ userId, }: {
        /**
         * user ID of the user
         */
        userId: number;
    }): CancelablePromise<ForgeOutbox>;
}
