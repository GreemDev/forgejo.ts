/**
 * EditQuotaRuleOptions represents the options for editing a quota rule
 */
export type EditQuotaRuleOptions = {
    /**
     * The limit set by the rule
     */
    limit?: number;
    /**
     * The subjects affected by the rule
     */
    subjects?: Array<string>;
};
