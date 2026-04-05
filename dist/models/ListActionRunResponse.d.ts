import type { ActionRun } from './ActionRun';
/**
 * ListActionRunResponse return a list of ActionRun
 */
export type ListActionRunResponse = {
    total_count?: number;
    workflow_runs?: Array<ActionRun>;
};
