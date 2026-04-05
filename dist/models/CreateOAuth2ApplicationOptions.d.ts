/**
 * CreateOAuth2ApplicationOptions holds options to create an oauth2 application
 */
export type CreateOAuth2ApplicationOptions = {
    confidential_client?: boolean;
    name?: string;
    redirect_uris?: Array<string>;
};
