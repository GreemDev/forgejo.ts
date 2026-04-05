"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageService = void 0;
class PackageService {
    constructor(httpRequest) {
        this.httpRequest = httpRequest;
    }
    /**
     * Gets all packages of an owner
     * @returns Package PackageList
     * @throws ApiError
     */
    listPackages({ owner, page, limit, type, q, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/packages/{owner}',
            path: {
                'owner': owner,
            },
            query: {
                'page': page,
                'limit': limit,
                'type': type,
                'q': q,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Link a package to a repository
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    linkPackage({ owner, type, name, repoName, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/packages/{owner}/{type}/{name}/-/link/{repo_name}',
            path: {
                'owner': owner,
                'type': type,
                'name': name,
                'repo_name': repoName,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Unlink a package from a repository
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    unlinkPackage({ owner, type, name, }) {
        return this.httpRequest.request({
            method: 'POST',
            url: '/packages/{owner}/{type}/{name}/-/unlink',
            path: {
                'owner': owner,
                'type': type,
                'name': name,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Gets a package
     * @returns Package Package
     * @throws ApiError
     */
    getPackage({ owner, type, name, version, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/packages/{owner}/{type}/{name}/{version}',
            path: {
                'owner': owner,
                'type': type,
                'name': name,
                'version': version,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Delete a package
     * @returns void
     * @throws ApiError
     */
    deletePackage({ owner, type, name, version, }) {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/packages/{owner}/{type}/{name}/{version}',
            path: {
                'owner': owner,
                'type': type,
                'name': name,
                'version': version,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
    /**
     * Gets all files of a package
     * @returns PackageFile PackageFileList
     * @throws ApiError
     */
    listPackageFiles({ owner, type, name, version, }) {
        return this.httpRequest.request({
            method: 'GET',
            url: '/packages/{owner}/{type}/{name}/{version}/files',
            path: {
                'owner': owner,
                'type': type,
                'name': name,
                'version': version,
            },
            errors: {
                404: `APINotFound is a not found error response`,
            },
        });
    }
}
exports.PackageService = PackageService;
