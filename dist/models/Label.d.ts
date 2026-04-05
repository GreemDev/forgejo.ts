/**
 * Label a label to an issue or a pr
 */
export type Label = {
    color?: string;
    description?: string;
    exclusive?: boolean;
    id?: number;
    is_archived?: boolean;
    name?: string;
    url?: string;
};
