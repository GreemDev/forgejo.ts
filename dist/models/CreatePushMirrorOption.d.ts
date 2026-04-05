export type CreatePushMirrorOption = {
    branch_filter?: string;
    interval?: string;
    remote_address?: string;
    remote_password?: string;
    remote_username?: string;
    sync_on_commit?: boolean;
    use_ssh?: boolean;
};
