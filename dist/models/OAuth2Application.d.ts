export type OAuth2Application = {
    client_id?: string;
    client_secret?: string;
    confidential_client?: boolean;
    created?: string;
    id?: number;
    name?: string;
    redirect_uris?: Array<string>;
};
