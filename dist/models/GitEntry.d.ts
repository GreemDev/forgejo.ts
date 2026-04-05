/**
 * GitEntry represents a git tree
 */
export type GitEntry = {
    mode?: string;
    path?: string;
    sha?: string;
    size?: number;
    type?: string;
    url?: string;
};
