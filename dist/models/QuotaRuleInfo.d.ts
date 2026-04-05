/**
 * QuotaRuleInfo contains information about a quota rule
 */
export type QuotaRuleInfo = {
    /**
     * The limit set by the rule
     */
    limit?: number;
    /**
     * Name of the rule (only shown to admins)
     */
    name?: string;
    /**
     * Subjects the rule affects
     */
    subjects?: Array<string>;
};
