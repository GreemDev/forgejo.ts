import type { Repository } from './Repository';
import type { User } from './User';
/**
 * Package represents a package
 */
export type Package = {
    created_at?: string;
    creator?: User;
    html_url?: string;
    id?: number;
    name?: string;
    owner?: User;
    repository?: Repository;
    type?: string;
    version?: string;
};
