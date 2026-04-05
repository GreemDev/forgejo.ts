import type { IssueConfigContactLink } from './IssueConfigContactLink';
export type IssueConfig = {
    blank_issues_enabled?: boolean;
    contact_links?: Array<IssueConfigContactLink>;
};
