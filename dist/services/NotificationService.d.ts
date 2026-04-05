import type { NotificationCount } from '../models/NotificationCount';
import type { NotificationThread } from '../models/NotificationThread';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class NotificationService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * List users's notification threads
     * @returns NotificationThread NotificationThreadList
     * @throws ApiError
     */
    notifyGetList({ all, statusTypes, subjectType, since, before, page, limit, }: {
        /**
         * If true, show notifications marked as read. Default value is false
         */
        all?: boolean;
        /**
         * Show notifications with the provided status types. Options are: unread, read and/or pinned. Defaults to unread & pinned.
         */
        statusTypes?: Array<string>;
        /**
         * filter notifications by subject type
         */
        subjectType?: Array<string>;
        /**
         * Only show notifications updated after the given time. This is a timestamp in RFC 3339 format
         */
        since?: string;
        /**
         * Only show notifications updated before the given time. This is a timestamp in RFC 3339 format
         */
        before?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<NotificationThread>>;
    /**
     * Mark notification threads as read, pinned or unread
     * @returns NotificationThread NotificationThreadList
     * @throws ApiError
     */
    notifyReadList({ lastReadAt, all, statusTypes, toStatus, }: {
        /**
         * Describes the last point that notifications were checked. Anything updated since this time will not be updated.
         */
        lastReadAt?: string;
        /**
         * If true, mark all notifications on this repo. Default value is false
         */
        all?: boolean;
        /**
         * Mark notifications with the provided status types. Options are: unread, read and/or pinned. Defaults to unread.
         */
        statusTypes?: Array<string>;
        /**
         * Status to mark notifications as, Defaults to read.
         */
        toStatus?: string;
    }): CancelablePromise<Array<NotificationThread>>;
    /**
     * Check if unread notifications exist
     * @returns NotificationCount Number of unread notifications
     * @throws ApiError
     */
    notifyNewAvailable(): CancelablePromise<NotificationCount>;
    /**
     * Get notification thread by ID
     * @returns NotificationThread NotificationThread
     * @throws ApiError
     */
    notifyGetThread({ id, }: {
        /**
         * id of notification thread
         */
        id: number;
    }): CancelablePromise<NotificationThread>;
    /**
     * Mark notification thread as read by ID
     * @returns NotificationThread NotificationThread
     * @throws ApiError
     */
    notifyReadThread({ id, toStatus, }: {
        /**
         * id of notification thread
         */
        id: number;
        /**
         * Status to mark notifications as
         */
        toStatus?: string;
    }): CancelablePromise<NotificationThread>;
    /**
     * List users's notification threads on a specific repo
     * @returns NotificationThread NotificationThreadList
     * @throws ApiError
     */
    notifyGetRepoList({ owner, repo, all, statusTypes, subjectType, since, before, page, limit, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * If true, show notifications marked as read. Default value is false
         */
        all?: boolean;
        /**
         * Show notifications with the provided status types. Options are: unread, read and/or pinned. Defaults to unread & pinned
         */
        statusTypes?: Array<string>;
        /**
         * filter notifications by subject type
         */
        subjectType?: Array<string>;
        /**
         * Only show notifications updated after the given time. This is a timestamp in RFC 3339 format
         */
        since?: string;
        /**
         * Only show notifications updated before the given time. This is a timestamp in RFC 3339 format
         */
        before?: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
    }): CancelablePromise<Array<NotificationThread>>;
    /**
     * Mark notification threads as read, pinned or unread on a specific repo
     * @returns NotificationThread NotificationThreadList
     * @throws ApiError
     */
    notifyReadRepoList({ owner, repo, all, statusTypes, toStatus, lastReadAt, }: {
        /**
         * owner of the repo
         */
        owner: string;
        /**
         * name of the repo
         */
        repo: string;
        /**
         * If true, mark all notifications on this repo. Default value is false
         */
        all?: boolean;
        /**
         * Mark notifications with the provided status types. Options are: unread, read and/or pinned. Defaults to unread.
         */
        statusTypes?: Array<string>;
        /**
         * Status to mark notifications as. Defaults to read.
         */
        toStatus?: string;
        /**
         * Describes the last point that notifications were checked. Anything updated since this time will not be updated.
         */
        lastReadAt?: string;
    }): CancelablePromise<Array<NotificationThread>>;
}
