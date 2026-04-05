import type { Package } from '../models/Package';
import type { PackageFile } from '../models/PackageFile';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export declare class PackageService {
    readonly httpRequest: BaseHttpRequest;
    constructor(httpRequest: BaseHttpRequest);
    /**
     * Gets all packages of an owner
     * @returns Package PackageList
     * @throws ApiError
     */
    listPackages({ owner, page, limit, type, q, }: {
        /**
         * owner of the packages
         */
        owner: string;
        /**
         * page number of results to return (1-based)
         */
        page?: number;
        /**
         * page size of results
         */
        limit?: number;
        /**
         * package type filter
         */
        type?: 'alpine' | 'cargo' | 'chef' | 'composer' | 'conan' | 'conda' | 'container' | 'cran' | 'debian' | 'generic' | 'go' | 'helm' | 'maven' | 'npm' | 'nuget' | 'pub' | 'pypi' | 'rpm' | 'rubygems' | 'swift' | 'vagrant';
        /**
         * name filter
         */
        q?: string;
    }): CancelablePromise<Array<Package>>;
    /**
     * Link a package to a repository
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    linkPackage({ owner, type, name, repoName, }: {
        /**
         * owner of the package
         */
        owner: string;
        /**
         * type of the package
         */
        type: string;
        /**
         * name of the package
         */
        name: string;
        /**
         * name of the repository to link.
         */
        repoName: string;
    }): CancelablePromise<any>;
    /**
     * Unlink a package from a repository
     * @returns any APIEmpty is an empty response
     * @throws ApiError
     */
    unlinkPackage({ owner, type, name, }: {
        /**
         * owner of the package
         */
        owner: string;
        /**
         * type of the package
         */
        type: string;
        /**
         * name of the package
         */
        name: string;
    }): CancelablePromise<any>;
    /**
     * Gets a package
     * @returns Package Package
     * @throws ApiError
     */
    getPackage({ owner, type, name, version, }: {
        /**
         * owner of the package
         */
        owner: string;
        /**
         * type of the package
         */
        type: string;
        /**
         * name of the package
         */
        name: string;
        /**
         * version of the package
         */
        version: string;
    }): CancelablePromise<Package>;
    /**
     * Delete a package
     * @returns void
     * @throws ApiError
     */
    deletePackage({ owner, type, name, version, }: {
        /**
         * owner of the package
         */
        owner: string;
        /**
         * type of the package
         */
        type: string;
        /**
         * name of the package
         */
        name: string;
        /**
         * version of the package
         */
        version: string;
    }): CancelablePromise<void>;
    /**
     * Gets all files of a package
     * @returns PackageFile PackageFileList
     * @throws ApiError
     */
    listPackageFiles({ owner, type, name, version, }: {
        /**
         * owner of the package
         */
        owner: string;
        /**
         * type of the package
         */
        type: string;
        /**
         * name of the package
         */
        name: string;
        /**
         * version of the package
         */
        version: string;
    }): CancelablePromise<Array<PackageFile>>;
}
