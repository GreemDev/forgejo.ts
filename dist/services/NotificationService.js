"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
class NotificationService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * List users's notification threads
     * @returns NotificationThread NotificationThreadList
     * @throws ApiError
     */
    notifyGetList({ all, statusTypes, subjectType, since, before, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/notifications',
            query: {
                'all': all,
                'status-types': statusTypes,
                'subject-type': subjectType,
                'since': since,
                'before': before,
                'page': page,
                'limit': limit,
            },
        });
    }
    /**
     * Mark notification threads as read, pinned or unread
     * @returns NotificationThread NotificationThreadList
     * @throws ApiError
     */
    notifyReadList({ lastReadAt, all, statusTypes, toStatus, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/notifications',
            query: {
                'last_read_at': lastReadAt,
                'all': all,
                'status-types': statusTypes,
                'to-status': toStatus,
            },
        });
    }
    /**
     * Check if unread notifications exist
     * @returns NotificationCount Number of unread notifications
     * @throws ApiError
     */
    notifyNewAvailable() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/notifications/new',
        });
    }
    /**
     * Get notification thread by ID
     * @returns NotificationThread NotificationThread
     * @throws ApiError
     */
    notifyGetThread({ id, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/notifications/threads/{id}',
            path: {
                'id': id,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Mark notification thread as read by ID
     * @returns NotificationThread NotificationThread
     * @throws ApiError
     */
    notifyReadThread({ id, toStatus = 'read', }) {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/notifications/threads/{id}',
            path: {
                'id': id,
            },
            query: {
                'to-status': toStatus,
            },
            errors: {
                403: `APIForbiddenError is a forbidden error response`,
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * List users's notification threads on a specific repo
     * @returns NotificationThread NotificationThreadList
     * @throws ApiError
     */
    notifyGetRepoList({ owner, repo, all, statusTypes, subjectType, since, before, page, limit, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/repos/{owner}/{repo}/notifications',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'all': all,
                'status-types': statusTypes,
                'subject-type': subjectType,
                'since': since,
                'before': before,
                'page': page,
                'limit': limit,
            },
        });
    }
    /**
     * Mark notification threads as read, pinned or unread on a specific repo
     * @returns NotificationThread NotificationThreadList
     * @throws ApiError
     */
    notifyReadRepoList({ owner, repo, all, statusTypes, toStatus, lastReadAt, }) {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/repos/{owner}/{repo}/notifications',
            path: {
                'owner': owner,
                'repo': repo,
            },
            query: {
                'all': all,
                'status-types': statusTypes,
                'to-status': toStatus,
                'last_read_at': lastReadAt,
            },
        });
    }
}
exports.NotificationService = NotificationService;
