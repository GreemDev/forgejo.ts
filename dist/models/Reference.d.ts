import type { GitObject } from './GitObject';
export type Reference = {
    object?: GitObject;
    ref?: string;
    url?: string;
};
