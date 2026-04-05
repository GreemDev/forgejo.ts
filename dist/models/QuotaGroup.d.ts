import type { QuotaRuleInfo } from './QuotaRuleInfo';
/**
 * QuotaGroup represents a quota group
 */
export type QuotaGroup = {
    /**
     * Name of the group
     */
    name?: string;
    /**
     * Rules associated with the group
     */
    rules?: Array<QuotaRuleInfo>;
};
