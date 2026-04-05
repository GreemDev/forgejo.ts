/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * AddCollaboratorOption options when adding a user as a collaborator of a repository
 */
export type AddCollaboratorOption = {
    permission?: AddCollaboratorOption.permission;
};
export namespace AddCollaboratorOption {
    export enum permission {
        READ = 'read',
        WRITE = 'write',
        ADMIN = 'admin',
    }
}

