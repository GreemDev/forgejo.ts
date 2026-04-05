import type { ActionTask } from './ActionTask';
/**
 * ActionTaskResponse returns a ActionTask
 */
export type ActionTaskResponse = {
    total_count?: number;
    workflow_runs?: Array<ActionTask>;
};
