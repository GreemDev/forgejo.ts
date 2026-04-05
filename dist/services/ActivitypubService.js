"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivitypubService = void 0;
class ActivitypubService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * Returns the instance's Actor
     * @returns ActivityPub ActivityPub
     * @throws ApiError
     */
    activitypubInstanceActor() {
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
    activitypubInstanceActorInbox() {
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
    activitypubInstanceActorOutbox() {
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
    activitypubRepository({ repositoryId, }) {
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
    activitypubRepositoryInbox({ repositoryId, body, }) {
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
    activitypubRepositoryOutbox({ repositoryId, }) {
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
    activitypubPerson({ userId, }) {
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
    activitypubPersonActivityNote({ userId, activityId, }) {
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
    activitypubPersonActivity({ userId, activityId, }) {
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
    activitypubPersonInbox({ userId, }) {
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
    activitypubPersonFeed({ userId, }) {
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
exports.ActivitypubService = ActivitypubService;
