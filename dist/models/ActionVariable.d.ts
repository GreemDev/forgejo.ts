/**
 * ActionVariable return value of the query API
 */
export type ActionVariable = {
    /**
     * the value of the variable
     */
    data?: string;
    /**
     * the name of the variable
     */
    name?: string;
    /**
     * the owner to which the variable belongs
     */
    owner_id?: number;
    /**
     * the repository to which the variable belongs
     */
    repo_id?: number;
};
