/**
 * Cron represents a Cron task
 */
export type Cron = {
    exec_times?: number;
    name?: string;
    next?: string;
    prev?: string;
    schedule?: string;
};
