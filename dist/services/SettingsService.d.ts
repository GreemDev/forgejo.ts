import type { GeneralAPISettings } from '../models/GeneralAPISettings';
import type { GeneralAttachmentSettings } from '../models/GeneralAttachmentSettings';
import type { GeneralRepoSettings } from '../models/GeneralRepoSettings';
import type { GeneralUISettings } from '../models/GeneralUISettings';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class SettingsService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * Get instance's global settings for api
     * @returns GeneralAPISettings GeneralAPISettings
     * @throws ApiError
     */
    getGeneralApiSettings(): CancelablePromise<GeneralAPISettings>;
    /**
     * Get instance's global settings for Attachment
     * @returns GeneralAttachmentSettings GeneralAttachmentSettings
     * @throws ApiError
     */
    getGeneralAttachmentSettings(): CancelablePromise<GeneralAttachmentSettings>;
    /**
     * Get instance's global settings for repositories
     * @returns GeneralRepoSettings GeneralRepoSettings
     * @throws ApiError
     */
    getGeneralRepositorySettings(): CancelablePromise<GeneralRepoSettings>;
    /**
     * Get instance's global settings for ui
     * @returns GeneralUISettings GeneralUISettings
     * @throws ApiError
     */
    getGeneralUiSettings(): CancelablePromise<GeneralUISettings>;
}
