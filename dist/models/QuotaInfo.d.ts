import type { QuotaGroupList } from './QuotaGroupList';
import type { QuotaUsed } from './QuotaUsed';
/**
 * QuotaInfo represents information about a user's quota
 */
export type QuotaInfo = {
    groups?: QuotaGroupList;
    used?: QuotaUsed;
};
