import type { CreateHookOptionConfig } from './CreateHookOptionConfig';
/**
 * CreateHookOption options when create a hook
 */
export type CreateHookOption = {
    active?: boolean;
    authorization_header?: string;
    branch_filter?: string;
    config: CreateHookOptionConfig;
    events?: Array<string>;
    type: CreateHookOption.type;
};
export declare namespace CreateHookOption {
    enum type {
        FORGEJO = "forgejo",
        DINGTALK = "dingtalk",
        DISCORD = "discord",
        GITEA = "gitea",
        GOGS = "gogs",
        MSTEAMS = "msteams",
        SLACK = "slack",
        TELEGRAM = "telegram",
        FEISHU = "feishu",
        WECHATWORK = "wechatwork",
        PACKAGIST = "packagist"
    }
}
