/**
 * EditHookOption options when modify one hook
 */
export type EditHookOption = {
    active?: boolean;
    authorization_header?: string;
    branch_filter?: string;
    config?: Record<string, string>;
    events?: Array<string>;
};
