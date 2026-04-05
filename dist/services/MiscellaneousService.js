"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiscellaneousService = void 0;
class MiscellaneousService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * Returns a list of all gitignore templates
     * @returns string GitignoreTemplateList
     * @throws ApiError
     */
    listGitignoresTemplates() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/gitignore/templates',
        });
    }
    /**
     * Returns information about a gitignore template
     * @returns GitignoreTemplateInfo GitignoreTemplateInfo
     * @throws ApiError
     */
    getGitignoreTemplateInfo({ name, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/gitignore/templates/{name}',
            path: {
                'name': name,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Returns a list of all label templates
     * @returns string LabelTemplateList
     * @throws ApiError
     */
    listLabelTemplates() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/label/templates',
        });
    }
    /**
     * Returns all labels in a template
     * @returns LabelTemplate LabelTemplateInfo
     * @throws ApiError
     */
    getLabelTemplateInfo({ name, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/label/templates/{name}',
            path: {
                'name': name,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Returns a list of all license templates
     * @returns LicensesTemplateListEntry LicenseTemplateList
     * @throws ApiError
     */
    listLicenseTemplates() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/licenses',
        });
    }
    /**
     * Returns information about a license template
     * @returns LicenseTemplateInfo LicenseTemplateInfo
     * @throws ApiError
     */
    getLicenseTemplateInfo({ name, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/licenses/{name}',
            path: {
                'name': name,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Render a markdown document as HTML
     * @returns string MarkdownRender is a rendered markdown document
     * @throws ApiError
     */
    renderMarkdown({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/markdown',
            body: body,
            errors: {
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Render raw markdown as HTML
     * @returns string MarkdownRender is a rendered markdown document
     * @throws ApiError
     */
    renderMarkdownRaw({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/markdown/raw',
            body: body,
            errors: {
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Render a markup document as HTML
     * @returns string MarkupRender is a rendered markup document
     * @throws ApiError
     */
    renderMarkup({ body, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/markup',
            body: body,
            errors: {
                422: `APIValidationError is error format response related to input validation`,
            },
        });
    }
    /**
     * Returns the nodeinfo of the Forgejo application
     * @returns NodeInfo NodeInfo
     * @throws ApiError
     */
    getNodeInfo() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/nodeinfo',
        });
    }
    /**
     * Get default signing-key.gpg
     * @returns string GPG armored public key
     * @throws ApiError
     */
    getSigningKey() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/signing-key.gpg',
        });
    }
    /**
     * Get default signing-key.ssh
     * @returns string SSH public key in OpenSSH authorized key format
     * @throws ApiError
     */
    getSshSigningKey() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/signing-key.ssh',
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Returns the version of the running application
     * @returns ServerVersion ServerVersion
     * @throws ApiError
     */
    getVersion() {
        return this.httpRequest.request({
            method: 'GET',
            url: '/version',
        });
    }
}
exports.MiscellaneousService = MiscellaneousService;
