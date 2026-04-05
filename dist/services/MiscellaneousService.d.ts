import type { GitignoreTemplateInfo } from '../models/GitignoreTemplateInfo';
import type { LabelTemplate } from '../models/LabelTemplate';
import type { LicensesTemplateListEntry } from '../models/LicensesTemplateListEntry';
import type { LicenseTemplateInfo } from '../models/LicenseTemplateInfo';
import type { MarkdownOption } from '../models/MarkdownOption';
import type { MarkupOption } from '../models/MarkupOption';
import type { NodeInfo } from '../models/NodeInfo';
import type { ServerVersion } from '../models/ServerVersion';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class MiscellaneousService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * Returns a list of all gitignore templates
     * @returns string GitignoreTemplateList
     * @throws ApiError
     */
    listGitignoresTemplates(): CancelablePromise<Array<string>>;
    /**
     * Returns information about a gitignore template
     * @returns GitignoreTemplateInfo GitignoreTemplateInfo
     * @throws ApiError
     */
    getGitignoreTemplateInfo({ name, }: {
        /**
         * name of the template
         */
        name: string;
    }): CancelablePromise<GitignoreTemplateInfo>;
    /**
     * Returns a list of all label templates
     * @returns string LabelTemplateList
     * @throws ApiError
     */
    listLabelTemplates(): CancelablePromise<Array<string>>;
    /**
     * Returns all labels in a template
     * @returns LabelTemplate LabelTemplateInfo
     * @throws ApiError
     */
    getLabelTemplateInfo({ name, }: {
        /**
         * name of the template
         */
        name: string;
    }): CancelablePromise<Array<LabelTemplate>>;
    /**
     * Returns a list of all license templates
     * @returns LicensesTemplateListEntry LicenseTemplateList
     * @throws ApiError
     */
    listLicenseTemplates(): CancelablePromise<Array<LicensesTemplateListEntry>>;
    /**
     * Returns information about a license template
     * @returns LicenseTemplateInfo LicenseTemplateInfo
     * @throws ApiError
     */
    getLicenseTemplateInfo({ name, }: {
        /**
         * name of the license
         */
        name: string;
    }): CancelablePromise<LicenseTemplateInfo>;
    /**
     * Render a markdown document as HTML
     * @returns string MarkdownRender is a rendered markdown document
     * @throws ApiError
     */
    renderMarkdown({ body, }: {
        body?: MarkdownOption;
    }): CancelablePromise<string>;
    /**
     * Render raw markdown as HTML
     * @returns string MarkdownRender is a rendered markdown document
     * @throws ApiError
     */
    renderMarkdownRaw({ body, }: {
        /**
         * Request body to render
         */
        body: string;
    }): CancelablePromise<string>;
    /**
     * Render a markup document as HTML
     * @returns string MarkupRender is a rendered markup document
     * @throws ApiError
     */
    renderMarkup({ body, }: {
        body?: MarkupOption;
    }): CancelablePromise<string>;
    /**
     * Returns the nodeinfo of the Forgejo application
     * @returns NodeInfo NodeInfo
     * @throws ApiError
     */
    getNodeInfo(): CancelablePromise<NodeInfo>;
    /**
     * Get default signing-key.gpg
     * @returns string GPG armored public key
     * @throws ApiError
     */
    getSigningKey(): CancelablePromise<string>;
    /**
     * Get default signing-key.ssh
     * @returns string SSH public key in OpenSSH authorized key format
     * @throws ApiError
     */
    getSshSigningKey(): CancelablePromise<string>;
    /**
     * Returns the version of the running application
     * @returns ServerVersion ServerVersion
     * @throws ApiError
     */
    getVersion(): CancelablePromise<ServerVersion>;
}
