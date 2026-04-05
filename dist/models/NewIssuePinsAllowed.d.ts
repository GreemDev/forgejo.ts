/**
 * NewIssuePinsAllowed represents an API response that says if new Issue Pins are allowed
 */
export type NewIssuePinsAllowed = {
    issues?: boolean;
    pull_requests?: boolean;
};
