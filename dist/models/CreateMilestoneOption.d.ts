/**
 * CreateMilestoneOption options for creating a milestone
 */
export type CreateMilestoneOption = {
    description?: string;
    due_on?: string;
    state?: CreateMilestoneOption.state;
    title?: string;
};
export declare namespace CreateMilestoneOption {
    enum state {
        OPEN = "open",
        CLOSED = "closed"
    }
}
