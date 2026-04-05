/**
 * CreateQuotaRuleOptions represents the options for creating a quota rule
 */
export type CreateQuotaRuleOptions = {
    /**
     * The limit set by the rule
     */
    limit?: number;
    /**
     * Name of the rule to create
     */
    name?: string;
    /**
     * The subjects affected by the rule
     */
    subjects?: Array<string>;
};
