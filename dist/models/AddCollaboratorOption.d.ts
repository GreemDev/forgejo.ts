/**
 * AddCollaboratorOption options when adding a user as a collaborator of a repository
 */
export type AddCollaboratorOption = {
    permission?: AddCollaboratorOption.permission;
};
export declare namespace AddCollaboratorOption {
    enum permission {
        READ = "read",
        WRITE = "write",
        ADMIN = "admin"
    }
}
