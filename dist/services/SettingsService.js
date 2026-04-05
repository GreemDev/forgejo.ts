"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsService = void 0;
class SettingsService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * Get instance's global settings for api
     * @returns GeneralAPISettings GeneralAPISettings
     * @throws ApiError
     */
    getGeneralApiSettings() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/settings/api',
        });
    }
    /**
     * Get instance's global settings for Attachment
     * @returns GeneralAttachmentSettings GeneralAttachmentSettings
     * @throws ApiError
     */
    getGeneralAttachmentSettings() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/settings/attachment',
        });
    }
    /**
     * Get instance's global settings for repositories
     * @returns GeneralRepoSettings GeneralRepoSettings
     * @throws ApiError
     */
    getGeneralRepositorySettings() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/settings/repository',
        });
    }
    /**
     * Get instance's global settings for ui
     * @returns GeneralUISettings GeneralUISettings
     * @throws ApiError
     */
    getGeneralUiSettings() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/settings/ui',
        });
    }
}
exports.SettingsService = SettingsService;
